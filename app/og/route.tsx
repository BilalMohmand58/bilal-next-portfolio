import { ImageResponse } from "next/og";
import { metaData } from "app/config";

export function GET(request: Request) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") || metaData.title;

  return new ImageResponse(
    (
      <div
        tw="flex flex-col w-full h-full justify-between p-16"
        style={{
          background: "linear-gradient(145deg, #f3f6f4 0%, #ccfbf1 55%, #99f6e4 100%)",
        }}
      >
        <div tw="flex text-xl tracking-widest uppercase text-[#0f766e] font-semibold">
          {metaData.name}
        </div>
        <div tw="flex flex-col">
          <h1
            tw="text-6xl font-bold tracking-tight text-[#0f1c1a] leading-tight"
            style={{ maxWidth: "90%" }}
          >
            {title}
          </h1>
          <p tw="text-2xl text-[#334155] mt-4">{metaData.jobTitle}</p>
        </div>
        <div tw="flex text-xl text-[#0f766e]">{metaData.baseUrl.replace("https://", "")}</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
