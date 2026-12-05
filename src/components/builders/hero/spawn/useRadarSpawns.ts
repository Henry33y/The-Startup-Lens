"use client";

import { useEffect, useRef, useState } from "react";
import { Builder } from "@/types";
import {
  MAX_ACTIVE_SPAWNS,
  RadarNode,
  SPAWN_INTERVAL_MS,
  SPAWN_LIFETIME_MS,
  pickSpawnPosition,
} from "@/components/builders/hero/spawn/model/radarSpawn";

// Timers are tracked outside React so the hook can clear every pending
// removal when the component unmounts or reduced motion turns spawning off.
export default function useRadarSpawns(builders: Builder[], enabled: boolean) {
  const [nodes, setNodes] = useState<RadarNode[]>([]);
  const nodesRef = useRef<RadarNode[]>([]);
  const builderCursorRef = useRef(0);
  const spawnCountRef = useRef(0);
  const timeoutIdsRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    if (!enabled || builders.length === 0) return;

    const timeouts = timeoutIdsRef.current;

    const spawn = () => {
      if (nodesRef.current.length >= MAX_ACTIVE_SPAWNS) return;

      const builder = builders[builderCursorRef.current % builders.length];
      builderCursorRef.current += 1;

      const key = `${builder.id}-${spawnCountRef.current}`;
      spawnCountRef.current += 1;

      const node: RadarNode = {
        key,
        builder,
        ...pickSpawnPosition(builder, nodesRef.current),
      };

      nodesRef.current = [...nodesRef.current, node];
      setNodes(nodesRef.current);

      const removal = setTimeout(() => {
        nodesRef.current = nodesRef.current.filter(
          (item) => item.key !== key
        );
        setNodes(nodesRef.current);
        timeouts.delete(removal);
      }, SPAWN_LIFETIME_MS);

      timeouts.add(removal);
    };

    spawn();
    const interval = setInterval(spawn, SPAWN_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      timeouts.forEach(clearTimeout);
      timeouts.clear();
      nodesRef.current = [];
      setNodes([]);
    };
  }, [builders, enabled]);

  return nodes;
}
