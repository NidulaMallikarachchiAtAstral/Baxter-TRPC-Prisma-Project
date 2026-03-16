"use client";

import { useTRPC } from "@/lib/trpc/client";
import { useQuery } from "@tanstack/react-query";

export default function Test() {
  const trpc = useTRPC();
  const { data } = useQuery(trpc.getAllUsers.queryOptions());

  return (
    <div>
      {data?.map((x) => (
        <div key={x.id}>
          <p>{x.name}</p>
        </div>
      ))}
    </div>
  );
}
