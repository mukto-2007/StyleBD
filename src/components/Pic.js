// ছবি দেখানো: https লিংক হলে ছবি, না হলে ইমোজি
export default function Pic({ src }) {
  if (typeof src === "string" && src.startsWith("https://")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
    );
  }
  return <span>{src}</span>;
}
