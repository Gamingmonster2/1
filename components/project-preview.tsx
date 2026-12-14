"use client";

import { useState } from "react";
import { Globe } from "lucide-react";

export function ProjectPreview({ url, name }: { url: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const src = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200`;
  return (
    <div className="absolute inset-0">
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`معاينة موقع ${name}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition duration-500"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white/50">
            <Globe className="h-10 w-10 mx-auto mb-2 text-gold-300/60" />
            <div className="text-sm">{name}</div>
          </div>
        </div>
      )}
    </div>
  );
}
