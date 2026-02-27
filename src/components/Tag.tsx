export default function Tag({ children }: { children: string }) {
  return (
    <span className="inline-block px-3 py-1.5 text-xs font-semibold bg-[#e9e9e9] text-gray-700 rounded-full">
      {children}
    </span>
  );
}
