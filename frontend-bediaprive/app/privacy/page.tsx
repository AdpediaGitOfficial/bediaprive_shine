
import Footer from "@/components/layout/Footer";
import { termsData } from "@/constants/termsData";
import { Content, Title } from "@/components/ui";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Bedia Pottery",
  description:
    "Read the privacy policy for Bedia Pottery.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-umber text-cream">

      <div className="page-wrapper py-24">
           <Link href="/">
              <Image
                src="/logo-footer.png"
                alt="Bedia Pottery Logo"
                width={290}
                height={31}
                className=" absolute top-5 left-1/2 transform -translate-x-1/2 z-20"
              />
              </Link>
        <Title className="mb-4 mt-10">{termsData.title}</Title>
        <Content className="text-center">{termsData.subtitle}</Content>
        <div className="mt-[40px] bg-[#FFFFFF12] p-10 r ">
          {termsData.sections.map((section, index) => (
            <div key={index}>
              <Content className="font-semibold mb-4">
                {section.heading}
              </Content>
              <div className="mb-6">
                {section.content?.map((text, i) => (
                  <Content key={i} className="leading-[150%]">
                    {text}
                  </Content>
                ))}

                {section.points && (
                  <ul className="list-decimal  pl-5">
                    {section.points.map((item, i) => (
                      <Content key={i} className="leading-[150%]">
                        <li>{item}</li>
                      </Content>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
