import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <>
    <header className="container-x py-5"><Link href="/" aria-label={t("back")}><Logo className="text-[1.6rem]" /></Link></header>
    <main id="main" className="container-x flex flex-1 flex-col items-start justify-center pb-32 pt-16">
      <p className="label">{t("code")}</p>
      <h1 className="section-title mt-5">{t("title")}</h1>
      <p className="section-lead mt-5">{t("text")}</p>
      <Link href="/" className="btn btn-primary mt-10">{t("back")} <span aria-hidden="true">→</span></Link>
    </main>
    </>
  );
}
