"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTRPC } from "@/lib/trpc/client";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";

export default function Test() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const { data } = useQuery(trpc.getAllUsers.queryOptions());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const { mutateAsync, isPending } = useMutation(
    trpc.insertUser.mutationOptions({
      onError: (error) => {
        console.error(error);
      },
      onSuccess: () => {
        console.log("Success");
        queryClient.invalidateQueries(trpc.getAllUsers.queryOptions());
      },
    }),
  );

  const handleInsert = async () => {
    await mutateAsync({
      name: name,
      email: email,
    });
  };

  return (
    <div className="p-4">
      <p>{name}</p>
      <p>{email}</p>
      <div className="flex gap-2">
        {data?.map((x) => (
          <Badge className="bg-red-500" key={x.id}>
            {x.name}
          </Badge>
        ))}
      </div>
      <div className="flex flex-col">
        <div className="flex gap-2 p-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>
        <div className="flex gap-2 p-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
        <Button onClick={handleInsert} disabled={isPending}>
          Insert
        </Button>
      </div>
    </div>
  );
}
