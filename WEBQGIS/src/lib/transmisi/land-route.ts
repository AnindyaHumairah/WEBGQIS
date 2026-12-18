import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export type RouteSource = 'STRAIGHT' | 'GEOGRAPHIC' | 'OSRM';
export type RouteCoordinate = [longitude: number, latitude: number];

type Ring = RouteCoordinate[];
type Polygon = {
  bounds: [west: number, south: number, east: number, north: number];
  rings: Ring[];
};
type LandGeoJson = {
  type: 'FeatureCollection';
  features: Array<{
    geometry?: { type?: string; coordinates?: unknown };
  }>;
};

const LAND_BOUNDS = { west: 92, south: -3, east: 102, north: 9 };
const SAMPLE_INTERVAL_METERS = 250;
const ROUTE_GRID_STEP_DEGREES = 0.025;
let polygonsPromise: Promise<Polygon[]> | null = null;

function pointBounds(rings: Ring[]): Polygon['bounds'] {
  const bounds: Polygon['bounds'] = [180, 90, -180, -90];
  for (const ring of rings) {
    for (const [longitude, latitude] of ring) {
      bounds[0] = Math.min(bounds[0], longitude);
      bounds[1] = Math.min(bounds[1], latitude);
      bounds[2] = Math.max(bounds[2], longitude);
      bounds[3] = Math.max(bounds[3], latitude);
    }
  }
  return bounds;
}

async function loadLandPolygons(): Promise<Polygon[]> {
  if (!polygonsPromise) {
    polygonsPromise = readFile(
      join(process.cwd(), 'public', 'data', 'aceh-sumatra-land-10m.geojson'),
      'utf8'
    )
      .then((content) => {
        const data = JSON.parse(content) as LandGeoJson;
        const polygons: Polygon[] = [];
        for (const feature of data.features) {
          if (
            feature.geometry?.type !== 'MultiPolygon' ||
            !Array.isArray(feature.geometry.coordinates)
          )
            continue;
          for (const rawPolygon of feature.geometry.coordinates) {
            if (!Array.isArray(rawPolygon)) continue;
            const rings = rawPolygon.filter(
              (ring): ring is Ring =>
                Array.isArray(ring) &&
                ring.length >= 4 &&
                ring.every(
                  (point) =>
                    Array.isArray(point) &&
                    typeof point[0] === 'number' &&
                    typeof point[1] === 'number'
                )
            );
            if (rings.length) polygons.push({ rings, bounds: pointBounds(rings) });
          }
        }
        if (!polygons.length) throw new Error('Land polygon dataset is empty or invalid.');
        return polygons;
      })
      .catch((error) => {
        polygonsPromise = null;
        throw error;
      });
  }
  return polygonsPromise;
}

function isPointOnSegment(point: RouteCoordinate, start: RouteCoordinate, end: RouteCoordinate) {
  const [x, y] = point;
  const [x1, y1] = start;
  const [x2, y2] = end;
  const cross = (x - x1) * (y2 - y1) - (y - y1) * (x2 - x1);
  if (Math.abs(cross) > 1e-9) return false;
  return (
    x >= Math.min(x1, x2) - 1e-9 &&
    x <= Math.max(x1, x2) + 1e-9 &&
    y >= Math.min(y1, y2) - 1e-9 &&
    y <= Math.max(y1, y2) + 1e-9
  );
}

function pointInRing(point: RouteCoordinate, ring: Ring) {
  let inside = false;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
    const start = ring[index];
    const end = ring[previous];
    if (isPointOnSegment(point, start, end)) return true;
    const crossesLatitude = start[1] > point[1] !== end[1] > point[1];
    if (
      crossesLatitude &&
      point[0] < ((end[0] - start[0]) * (point[1] - start[1])) / (end[1] - start[1]) + start[0]
    ) {
      inside = !inside;
    }
  }
  return inside;
}

function isPointOnLand(point: RouteCoordinate, polygons: Polygon[]) {
  const [longitude, latitude] = point;
  for (const polygon of polygons) {
    const [west, south, east, north] = polygon.bounds;
    if (longitude < west || longitude > east || latitude < south || latitude > north) continue;
    if (!pointInRing(point, polygon.rings[0])) continue;
    if (!polygon.rings.slice(1).some((hole) => pointInRing(point, hole))) return true;
  }
  return false;
}

function checkLineAgainstPolygons(
  coordinates: RouteCoordinate[],
  polygons: Polygon[]
): LandCheckResult {
  if (coordinates.length < 2) return 'LAND';
  for (let segmentIndex = 1; segmentIndex < coordinates.length; segmentIndex += 1) {
    const start = coordinates[segmentIndex - 1];
    const end = coordinates[segmentIndex];
    const steps = Math.max(2, Math.ceil(distanceMeters(start, end) / SAMPLE_INTERVAL_METERS));
    if (steps > 20_000) return 'OUTSIDE_DATA';
    for (let step = 1; step < steps; step += 1) {
      const ratio = step / steps;
      const point: RouteCoordinate = [
        start[0] + (end[0] - start[0]) * ratio,
        start[1] + (end[1] - start[1]) * ratio,
      ];
      if (
        point[0] < LAND_BOUNDS.west ||
        point[0] > LAND_BOUNDS.east ||
        point[1] < LAND_BOUNDS.south ||
        point[1] > LAND_BOUNDS.north
      ) {
        return 'OUTSIDE_DATA';
      }
      if (!isPointOnLand(point, polygons)) return 'SEA';
    }
  }
  return 'LAND';
}

function haversineDistance(start: RouteCoordinate, end: RouteCoordinate) {
  return distanceMeters(start, end);
}

type GridNode = { id: number; x: number; y: number; coordinate: RouteCoordinate };

class MinHeap {
  private values: Array<{ id: number; score: number }> = [];

  get size() {
    return this.values.length;
  }

  push(value: { id: number; score: number }) {
    this.values.push(value);
    let index = this.values.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.values[parent].score <= value.score) break;
      this.values[index] = this.values[parent];
      index = parent;
    }
    this.values[index] = value;
  }

  pop() {
    const first = this.values[0];
    const last = this.values.pop();
    if (!first || !last || this.values.length === 0) return first;
    let index = 0;
    while (true) {
      const left = index * 2 + 1;
      const right = left + 1;
      if (left >= this.values.length) break;
      const child =
        right < this.values.length && this.values[right].score < this.values[left].score
          ? right
          : left;
      if (this.values[child].score >= last.score) break;
      this.values[index] = this.values[child];
      index = child;
    }
    this.values[index] = last;
    return first;
  }
}

function findLandGridPath(
  start: RouteCoordinate,
  end: RouteCoordinate,
  polygons: Polygon[]
): RouteCoordinate[] | null {
  const padding = 0.7;
  const west = Math.max(LAND_BOUNDS.west, Math.min(start[0], end[0]) - padding);
  const east = Math.min(LAND_BOUNDS.east, Math.max(start[0], end[0]) + padding);
  const south = Math.max(LAND_BOUNDS.south, Math.min(start[1], end[1]) - padding);
  const north = Math.min(LAND_BOUNDS.north, Math.max(start[1], end[1]) + padding);
  const step = Math.max(ROUTE_GRID_STEP_DEGREES, (east - west) / 179, (north - south) / 179);
  const width = Math.ceil((east - west) / step) + 1;
  const height = Math.ceil((north - south) / step) + 1;
  if (width * height > 40_000) return null;

  const nodes = new Map<number, GridNode>();
  const land = new Uint8Array(width * height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const coordinate: RouteCoordinate = [west + x * step, south + y * step];
      if (!isPointOnLand(coordinate, polygons)) continue;
      const id = y * width + x;
      land[id] = 1;
      nodes.set(id, { id, x, y, coordinate });
    }
  }

  const nearestConnectors = (endpoint: RouteCoordinate) => {
    const candidates = [...nodes.values()]
      .map((node) => ({ node, distance: haversineDistance(endpoint, node.coordinate) }))
      .filter(({ distance }) => distance <= 35_000)
      .sort((a, b) => a.distance - b.distance);
    return candidates
      .slice(0, 18)
      .filter(
        ({ node }) => checkLineAgainstPolygons([endpoint, node.coordinate], polygons) === 'LAND'
      )
      .map(({ node }) => node.id);
  };
  const starts = nearestConnectors(start);
  const goals = new Set(nearestConnectors(end));
  if (!starts.length || !goals.size) return null;

  const open = new MinHeap();
  const cameFrom = new Int32Array(width * height).fill(-1);
  const cost = new Float64Array(width * height).fill(Number.POSITIVE_INFINITY);
  const closed = new Uint8Array(width * height);
  for (const id of starts) {
    const node = nodes.get(id)!;
    cost[id] = haversineDistance(start, node.coordinate);
    open.push({ id, score: cost[id] + haversineDistance(node.coordinate, end) });
  }

  let goalId = -1;
  const directions = [
    [-1, -1],
    [0, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
  ] as const;
  while (open.size) {
    const current = open.pop();
    if (!current || closed[current.id]) continue;
    if (goals.has(current.id)) {
      goalId = current.id;
      break;
    }
    closed[current.id] = 1;
    const currentNode = nodes.get(current.id)!;
    for (const [dx, dy] of directions) {
      const x = currentNode.x + dx;
      const y = currentNode.y + dy;
      if (x < 0 || x >= width || y < 0 || y >= height) continue;
      const nextId = y * width + x;
      if (!land[nextId] || closed[nextId]) continue;
      const nextNode = nodes.get(nextId)!;
      if (
        checkLineAgainstPolygons([currentNode.coordinate, nextNode.coordinate], polygons) !== 'LAND'
      )
        continue;
      const nextCost =
        cost[current.id] + haversineDistance(currentNode.coordinate, nextNode.coordinate);
      if (nextCost >= cost[nextId]) continue;
      cameFrom[nextId] = current.id;
      cost[nextId] = nextCost;
      open.push({
        id: nextId,
        score: nextCost + haversineDistance(nextNode.coordinate, end),
      });
    }
  }
  if (goalId < 0) return null;

  const path: RouteCoordinate[] = [];
  for (let id = goalId; id >= 0; id = cameFrom[id]) {
    path.push(nodes.get(id)!.coordinate);
    if (cameFrom[id] < 0) break;
  }
  path.reverse();

  // Greedily remove grid corners while preserving a fully land-based geometry.
  const simplified: RouteCoordinate[] = [start];
  let anchor = -1;
  const fullPath = [...path, end];
  while (anchor < fullPath.length - 1) {
    let next = fullPath.length - 1;
    while (
      next > anchor + 1 &&
      checkLineAgainstPolygons([simplified[simplified.length - 1], fullPath[next]], polygons) !==
        'LAND'
    ) {
      next -= 1;
    }
    simplified.push(fullPath[next]);
    anchor = next;
  }
  return checkLineAgainstPolygons(simplified, polygons) === 'LAND' ? simplified : null;
}

/** Keeps straight segments on land and finds a deterministic land-only grid path only around sea. */
export async function generateHybridRoute(
  anchors: RouteCoordinate[]
): Promise<{ coordinates: RouteCoordinate[]; source: 'STRAIGHT' | 'GEOGRAPHIC' } | null> {
  const polygons = await loadLandPolygons();
  const output: RouteCoordinate[] = [];
  let usedGeographicRoute = false;
  for (let index = 1; index < anchors.length; index += 1) {
    const start = anchors[index - 1];
    const end = anchors[index];
    const check = checkLineAgainstPolygons([start, end], polygons);
    if (check === 'OUTSIDE_DATA') return null;
    const segment = check === 'LAND' ? [start, end] : findLandGridPath(start, end, polygons);
    if (!segment) return null;
    if (check === 'SEA') usedGeographicRoute = true;
    output.push(...(index === 1 ? segment : segment.slice(1)));
  }
  return {
    coordinates: output,
    source: usedGeographicRoute ? 'GEOGRAPHIC' : 'STRAIGHT',
  };
}

function distanceMeters(start: RouteCoordinate, end: RouteCoordinate) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const deltaLatitude = toRadians(end[1] - start[1]);
  const deltaLongitude = toRadians(end[0] - start[0]);
  const latitudeA = toRadians(start[1]);
  const latitudeB = toRadians(end[1]);
  const a =
    Math.sin(deltaLatitude / 2) ** 2 +
    Math.cos(latitudeA) * Math.cos(latitudeB) * Math.sin(deltaLongitude / 2) ** 2;
  return 12_742_017.6 * Math.asin(Math.sqrt(Math.min(1, a)));
}

export type LandCheckResult = 'LAND' | 'SEA' | 'OUTSIDE_DATA';

/** Samples a straight segment against the bundled Natural Earth land polygons. */
export async function checkLineAgainstLand(
  coordinates: RouteCoordinate[]
): Promise<LandCheckResult> {
  if (coordinates.length < 2) return 'LAND';
  const polygons = await loadLandPolygons();
  return checkLineAgainstPolygons(coordinates, polygons);
}
