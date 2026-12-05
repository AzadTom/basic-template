import AuthExample from "@/components/auth/Example";
import FilterContainer from "@/components/filters/FilterContainer";
import ContactUs from "@/components/forms/ContactForm";

export default function Home() {
  return (
    <main className="p-4">
      <FilterContainer/>
      <AuthExample />
      <ContactUs />
    </main>
  );
}
