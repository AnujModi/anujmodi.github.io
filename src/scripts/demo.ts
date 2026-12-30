/** Behaviour shared by the template demos. The page itself is complete without it. */
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
export const esc = (s: unknown) => String(s ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function startDemo(thanks: (fields: Record<string, string>) => string) {
  let timer: number;
  document.querySelectorAll('[data-demo]').forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const toast = $('#toast');
      toast.textContent = 'Demo: this business is invented, so this button does nothing.';
      toast.hidden = false;
      clearTimeout(timer);
      timer = window.setTimeout(() => (toast.hidden = true), 6000);
    }),
  );

  const form = $<HTMLFormElement>('#enquiry');
  const done = $('#done');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
    done.innerHTML = `<h3>Thank you, ${esc(fields.name)}</h3><p>${thanks(fields)}</p><p><span class="tag">Demo only: nothing was sent</span></p><button class="btn btn-line" type="button">Send another request</button>`;
    form.hidden = true;
    done.hidden = false;
    done.focus();
    done.querySelector('button')!.onclick = () => {
      form.reset();
      done.hidden = true;
      form.hidden = false;
      form.querySelector('input')!.focus();
    };
  });

  // Underline the menu link for the section on screen
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.links a')];
  const seen = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) for (const a of links) a.hash === `#${target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-30% 0px -65% 0px' },
  );
  document.querySelectorAll('section').forEach((s) => seen.observe(s));
}
