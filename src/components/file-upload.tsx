"use client";

import { UploadDropzone } from "@/lib/uploadthing";
import "@uploadthing/react/styles.css";
import Image from "next/image";
import { FileIcon, X } from "lucide-react";

interface FileUploadProps {
  onChange: (url?: string) => void;
  value: string;
  endpoint: "messageFile" | "serverImage";
}

export default function FileUpload({
  onChange,
  value,
  endpoint,
}: FileUploadProps) {
  const fileType = value?.split(".").pop();
  if (value && fileType !== "pdf") {
    return (
      <div className="relative w-20 h-20">
        <Image
          fill
          alt="Uploaded image"
          src={value}
          layout="fill"
          objectFit="cover"
          className="rounded-full"
        />
        <button
          className="rounded-full absolute top-0 right-0 bg-rose-600 p-0.5 text-white"
          onClick={() => onChange("")}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  if(value && fileType === "pdf") {
    return (
      <div className="rellative flex items-center p-2 mt-2 rounded-md bg-background">
        <FileIcon className="h-10 w-10 fill-indigo-200 stroke-indigo-400" />
        <a href={value} target="_blank" rel="noopener noreferrer" className="ml-2 text-sm text-indigo-500 hover:underline">
          {value}
        </a>
        <button
          className="rounded-full absolute -top-2 -right-2 bg-rose-600 p-0.5 text-white"
          onClick={() => onChange("")}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    )
  }

  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res) => onChange(res?.[0].url)}
      onUploadError={(err) => console.error(err)}
    ></UploadDropzone>
  );
}
