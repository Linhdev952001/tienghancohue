import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BarChart3, BookOpen, Headphones, Layers3, Menu, PlayCircle, Target, UsersRound } from "lucide-react";
import { BrandFooter } from "./catalog-shell";

export const metadata: Metadata = {
  title: "Tiếng Hàn Thu Huế — Mở cánh cửa đến Hàn Quốc",
  description: "Luyện thi TOPIK với lộ trình rõ ràng, đề thi sát thực tế và giải thích tiếng Việt.",
};

const reasons = [
  { title: "Phương pháp dễ hiểu", text: "Học từ gốc, nắm chắc kiến thức.", icon: Target },
  { title: "Lộ trình rõ ràng", text: "Phù hợp từng trình độ và mục tiêu TOPIK.", icon: Layers3 },
  { title: "Luyện đề sát thực", text: "Đề bám sát cấu trúc thi thực tế.", icon: BarChart3 },
  { title: "Giải thích dễ hiểu", text: "Xem lại đáp án và lời giải tiếng Việt.", icon: Headphones },
];

export default function Home() {
  return (
    <main className="thu-hue-landing landing-reference">
      <header className="landing-reference-nav">
        <Link className="landing-reference-brand" href="/" aria-label="Tiếng Hàn Thu Huế - Trang chủ">
          <Image src="/brand/tienghancohue-logo.jpg" alt="Tiếng Hàn Thu Huế" width={58} height={58} priority />
          <span>TIẾNG HÀN<br /><b>THU HUẾ</b></span>
        </Link>
        <nav aria-label="Điều hướng trang"><a href="#phuong-phap">Phương pháp</a><a href="#lo-trinh">Lộ trình</a><a href="#lien-he">Liên hệ</a></nav>
        <Link className="landing-reference-cta" href="/topik/levels">Thử luyện TOPIK <span>↗</span></Link>
        <details className="landing-reference-menu"><summary aria-label="Mở menu"><Menu /></summary><div><a href="#phuong-phap">Phương pháp</a><a href="#lo-trinh">Lộ trình</a><a href="#lien-he">Liên hệ</a><Link href="/topik/levels">Thử luyện TOPIK</Link></div></details>
      </header>

      <section className="landing-reference-hero">
        <div className="landing-reference-hero-copy">
          <p className="landing-reference-kicker">HỌC TỪ GỐC · TIẾN BỘ TỪNG NGÀY</p>
          <h1>Mở cánh cửa<br /><em>đến Hàn Quốc.</em></h1>
          <p className="landing-reference-lead">Tiếng Hàn Thu Huế đồng hành cùng bạn đến mục tiêu TOPIK — bằng lộ trình rõ ràng, gần gũi và bộ đề luyện tập sát thực tế.</p>
          <div className="landing-reference-actions"><Link className="landing-reference-primary" href="/topik/levels">Bắt đầu luyện thi <ArrowRight /></Link><a className="landing-reference-secondary" href="#phuong-phap"><PlayCircle /> Khám phá phương pháp</a></div>
        </div>
        <div className="landing-reference-hero-art"><Image src="/brand/thu-hue-landing-hero.png" alt="Cung điện Hàn Quốc và hoa anh đào" width={1000} height={620} priority /></div>
      </section>

      <section className="landing-reference-benefits" aria-label="Điểm nổi bật"><span><BookOpen /> <b>Lộ trình<br />rõ ràng</b></span><i /><span><UsersRound /> <b>Đề thi<br />thực tế</b></span><i /><span><BarChart3 /> <b>Giải thích<br />tiếng Việt</b></span></section>

      <section className="landing-reference-reasons" id="phuong-phap"><div className="landing-reference-section-title"><p>VÌ SAO CHỌN</p><h2>Tiếng Hàn Thu Huế?</h2></div><div className="landing-reference-reason-grid">{reasons.map(({ title, text, icon: Icon }) => <article key={title}><span className="landing-reference-reason-icon"><Icon /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>

      <section className="landing-reference-path" id="lo-trinh"><div><h2>Không cần đi nhanh.<br />Chỉ cần đi <em>đúng.</em></h2><p>Chọn cấp độ, chọn đề thi và làm từng phần theo đúng mục tiêu của bạn.</p><Link href="/topik/levels">Chọn cấp độ luyện thi <ArrowRight /></Link></div><Image src="/brand/topik-hero.png" alt="Sách và bàn học tiếng Hàn" width={800} height={480} /></section>

      <section className="landing-reference-contact" id="lien-he"><div><p>Sẵn sàng bắt đầu?</p><h2>Luyện thi TOPIK,<br /><em>luyện tập mỗi ngày.</em></h2><a href="tel:0774209999">☎ &nbsp;Liên hệ trực tiếp cô Huế · 0774 209 999</a></div><Image src="/brand/thu-hue-landing-hero.png" alt="Seoul Tower giữa hoa anh đào" width={700} height={430} /></section>

      <BrandFooter />
    </main>
  );
}
