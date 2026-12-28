import { Content, Title } from "@/components/ui";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-umber text-cream">
      <Title className="text-6xl font-bold mb-4">404</Title>
      <Content className="text-xl mb-8">Sorry, the page you are looking for does not exist.</Content>
      
    </div>
  );
}
