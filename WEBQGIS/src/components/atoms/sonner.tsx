"use client";

import { Toaster as Sonner, ToasterProps } from "sonner";

import { useTheme } from "@/core/providers/theme.provider";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      expand={false}
      visibleToasts={3}
      offset={16}
      mobileOffset={12}
      toastOptions={{
        duration: 45000,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
