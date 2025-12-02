import { TVideo } from "@repo/types/dist";
import { Card, CardDescription, CardTitle } from "../ui/card";
import Link from "next/link";
import Image from "next/image";

export const Video = ({ name, path, thumbnail }: TVideo) => {
  return (
    <Link href={path}>
      <Card>
        <CardTitle>
          <Image src={thumbnail} alt="Miniatura del video" />
        </CardTitle>
        <CardDescription>{name}</CardDescription>
      </Card>
    </Link>
  );
};
