"use client";

import { useEffect, useState } from "react";
import { fetchSiteContentApi } from "@/lib/api/admin";
import {
  resolveContent,
  type SiteContentMap,
} from "@/lib/content/siteContent";

let cache: Promise<SiteContentMap> | null = null;

function loadSiteContent(): Promise<SiteContentMap> {
  cache ??= fetchSiteContentApi().catch(() => ({}));
  return cache;
}

/** CMS section content with built-in fallbacks. One shared fetch per page load. */
export function useSiteSection<T extends object>(key: string, defaults: T): T {
  const [content, setContent] = useState<T>(defaults);
  useEffect(() => {
    let active = true;
    loadSiteContent().then((map) => {
      if (active) setContent(resolveContent(defaults, map[key]));
    });
    return () => {
      active = false;
    };
    // defaults are module constants at call sites
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return content;
}
