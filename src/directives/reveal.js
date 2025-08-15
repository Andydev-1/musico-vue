export default {
  mounted(el, binding) {
    const base = binding.value?.base || 'opacity-0 translate-y-6';
    const active = binding.value?.active || 'opacity-100 translate-y-0';
    el.classList.add('transition-all', 'duration-700', 'ease-out');
    base.split(' ').forEach(c => el.classList.add(c));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          base.split(' ').forEach(c => el.classList.remove(c));
          active.split(' ').forEach(c => el.classList.add(c));
          io.unobserve(el);
        }
      });
    }, { threshold: 0.2 });

    io.observe(el);
  },
};


