import View from "../../../views/index";
import { renderPage } from "../../../lib/page";
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "en", path: [] }];
}
export default function Page() {
  return renderPage(View, "/", "en");
}
