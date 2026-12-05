import AuthExample from "@/components/auth/Example";
import FilterContainer from "@/components/filters/FilterContainer";
import ContactUs from "@/components/forms/ContactForm";
import HightLightWrapper from "@/components/HightLightWrapper";

export default function Home() {
  return (
    <main className="p-4">
      <FilterContainer/>
      <AuthExample />
      <HightLightWrapper title="contact us form">
        <div className="min-h-screen flex justify-center items-center">
        <ContactUs />
      </div>
      </HightLightWrapper>
    </main>
  );
}
