export default function SiteFooter() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-[var(--content-max)] flex-col gap-2 px-[var(--space-page-x)] py-8 text-xs text-text-muted lg:flex-row lg:items-center lg:justify-between">
        <p>© 2026 David Prosper Isinguzo</p>
        <p>
          provisioned with <span className="text-teal">terraform</span> · served by{" "}
          <span className="text-teal">s3</span> and <span className="text-teal">cloudfront</span>
        </p>
      </div>
    </footer>
  );
}
