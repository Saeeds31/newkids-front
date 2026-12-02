// src/composables/useLandingScroll.js
import { ref, onMounted, onUnmounted } from "vue";

export function useLandingScroll() {
  const activeSection = ref("home");
  const isScrolled = ref(false);

  const navItems = [
    { id: "home", label: "صفحه اصلی" },
    { id: "about", label: "درباره نیوکیدز" },
    { id: "architecture", label: "معماری نیوکیدز" },
    { id: "world", label: "دنیای نیوکیدز" },
  ];

  let sectionObserver = null;

  const scrollToSection = (id) => {
    activeSection.value = id;
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleScroll = () => {
    isScrolled.value = window.scrollY > 50;

    // مشاهده بخش‌های فعال
    const sections = navItems
      .map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }))
      .filter((section) => section.element);

    const currentScroll = window.scrollY + 100;

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const rect = section.element.getBoundingClientRect();
      const top = rect.top + window.scrollY;

      if (currentScroll >= top) {
        activeSection.value = section.id;
        break;
      }
    }
  };

  onMounted(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // مقداردهی اولیه
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
    if (sectionObserver) {
      sectionObserver.disconnect();
    }
  });

  return {
    activeSection,
    isScrolled,
    scrollToSection,
    navItems,
  };
}
