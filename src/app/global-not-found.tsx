import DocumentLayout from "../layouts/document-layout";
export default function GlobalNotFound() {
  return (
    <DocumentLayout locale="en">
      <main className="mx-auto max-w-lg p-12">
        <h1>Page not found</h1>
        <a href="/">Back to Marcelo’s portfolio</a>
      </main>
    </DocumentLayout>
  );
}
