import NavigationSizebar from '@/components/navigation/navigation-sidebar';

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-full flex flex-row">
      <div className="md:!flex hidden h-full w-[72px] z-30 flex-col sticky right-0 inset-y-0">
        <NavigationSizebar />
      </div>
      <main className="h-full w-full">{children}</main>
    </div>
  );
}
