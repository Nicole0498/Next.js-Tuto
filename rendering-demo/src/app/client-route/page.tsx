"use client";

import { useTheme } from "@/components/theme-provider";
import { clientSideFunction } from "@/utils/client-utils";

import React from "react";

export default function ClientRoutePage() {
  const result = clientSideFunction();
  const theme = useTheme();

  return <>
    <h1 style={ {color: theme.colors.primary}}>Client router page</h1>
    <p>{result}</p>
  </>;
}