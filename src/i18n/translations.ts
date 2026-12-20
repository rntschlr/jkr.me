export interface Translation {
  nav: {
    skills: string;
    homelab: string;
    projects: string;
    about: string;
    contact: string;
  };
  hero: {
    badge: string;
    eyebrow: string;
    desc: string;
    cta: string;
    viewProjects: string;
    downloadCv: string;
    availabilityLabel: string;
    portraitNote: string;
    portraitAlt: string;
    deskTitle: string;
    metricsTitle: string;
    metrics: Array<{ value: string; label: string }>;
    signals: Array<{ label: string; value: string; detail: string }>;
  };
  skills: {
    label: string;
    heading: string;
    desc: string;
    items: Array<{ title: string; desc: string; tags: string[] }>;
  };
  homelab: {
    label: string;
    heading: string;
    desc: string;
    statusLabel: string;
    statusValue: string;
    repoLink: string;
    items: Array<{ title: string; desc: string; tags: string[] }>;
  };
  projects: {
    label: string;
    heading: string;
    desc: string;
    viewGithub: string;
    code: string;
    live: string;
    codeAria: string;
    liveAria: string;
    items: Array<{ title: string; desc: string; alt: string }>;
  };
  about: {
    label: string;
    heading: string;
    h3: string;
    p1: string;
    p2: string;
    statFinance: string;
    statBuilding: string;
    statHere: string;
    statHereLabel: string;
  };
  contact: {
    label: string;
    heading: string;
    desc: string;
    detailsHeading: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    locationLabel: string;
    locationValue: string;
    workRightsLabel: string;
    workRightsValue: string;
    languagesLabel: string;
    languagesValue: string;
    availabilityHeading: string;
    availabilityDesc: string;
    labelName: string;
    labelEmail: string;
    labelSubject: string;
    labelMessage: string;
    placeholderName: string;
    placeholderEmail: string;
    placeholderSubject: string;
    placeholderMessage: string;
    submit: string;
    submitting: string;
    successMsg: string;
    mailtoMsg: string;
    mailtoSubject: string;
    errRequired: string;
    errEmail: string;
    errLength: string;
    errGeneric: string;
  };
  footer: {
    email: string;
    backToTop: string;
  };
}

export const translations: Record<"en" | "hu", Translation> = {
  en: {
    nav: {
      skills: "Skills",
      homelab: "Homelab",
      projects: "Projects",
      about: "About",
      contact: "Contact",
    },
    hero: {
      badge: "Budapest · open to infrastructure and fintech work",
      eyebrow: "Linux, networking, and software around financial data.",
      desc: "Five years in finance, mostly risk and markets. I run Linux, virtualisation, and networks, and I write software when a spreadsheet isn't the right tool. I'm in Budapest. I have a family reunification visa, and will have work authorization soon.",
      cta: "Get in touch",
      viewProjects: "Projects",
      downloadCv: "Download CV",
      availabilityLabel: "Open to work",
      portraitNote: "Hungary",
      portraitAlt: "Portrait of Jack Rentschler",
      deskTitle: "At a glance",
      metricsTitle: "Homepage highlights",
      metrics: [
        { value: "5+ yrs", label: "finance, risk, markets" },
        { value: "3+ yrs", label: "writing software" },
        { value: "Hungary", label: "reunification visa; authorization soon" },
      ],
      signals: [
        {
          label: "Run",
          value: "Proxmox, Linux",
          detail: "DNS, VPN, containers, backups.",
        },
        {
          label: "Write",
          value: "TypeScript, Python",
          detail: "React sites, CLIs, small APIs.",
        },
        {
          label: "Before that",
          value: "Finance",
          detail: "Risk, credit, market data.",
        },
        {
          label: "Looking for",
          value: "Budapest",
          detail: "On-site or hybrid. Remote works.",
        },
      ],
    },
    skills: {
      label: "Skills",
      heading: "What I use",
      desc: "Infrastructure first, then the software, then the finance work that came before both. If it's listed, I've run it or used it on the job.",
      items: [
        {
          title: "Linux and virtualisation",
          desc: "Proxmox on hardware I own. LXC and KVM, a snapshot before I change anything, Debian underneath.",
          tags: ["Proxmox VE", "LXC", "KVM", "Linux", "Debian"],
        },
        {
          title: "Networking",
          desc: "DNS and DHCP on a network I ran at home, Tailscale for remote access, and routing and switching while I study for the CCNA.",
          tags: ["DNS", "DHCP", "Tailscale", "WireGuard", "CCNA"],
        },
        {
          title: "Security",
          desc: "SSH keys instead of passwords, a default-deny firewall, and least privilege on the services I host. Studying for Security+.",
          tags: ["SSH keys", "Firewalls", "Hardening", "Security+"],
        },
        {
          title: "Containers and monitoring",
          desc: "Docker and Compose behind Nginx Proxy Manager. Uptime Kuma for alerts, backups on a schedule, Portainer when I want a UI.",
          tags: ["Docker", "Compose", "Nginx Proxy Manager", "Uptime Kuma", "Portainer"],
        },
        {
          title: "Software",
          desc: "TypeScript and React for the web, Python for scripts and CLIs. Some C, C++, and Java. Node when the API can stay small.",
          tags: ["TypeScript", "React", "Python", "Node.js", "C/C++", "Java"],
        },
        {
          title: "Data and finance",
          desc: "SQL and Excel, plus five years of credit and market risk. KYC and AML from that work. I've used a Bloomberg Terminal.",
          tags: ["SQL", "Excel", "Credit risk", "KYC / AML", "Bloomberg"],
        },
      ],
    },
    homelab: {
      label: "Infrastructure",
      heading: "Homelab",
      desc: "A Proxmox box I designed and ran myself. Most of what I know about Linux, DNS, and containers came from keeping this up.",
      statusLabel: "Status",
      statusValue:
        "It ran through 2026 on a mini PC. The machine is in Budapest now. I'll bring the lab back once home internet is installed.",
      repoLink: "Architecture and runbook on GitHub",
      items: [
        {
          title: "Virtualisation",
          desc: "Proxmox VE with LXC and KVM on the same host. Snapshot before a change. Memory split between services that stay on and lab VMs I start when I need them.",
          tags: ["Proxmox VE", "LXC", "KVM", "Debian"],
        },
        {
          title: "DNS and filtering",
          desc: "Pi-hole as the resolver for the LAN. Blocklists, internal names for the hosts, and DHCP on the router pointed at it so a device can't quietly use something else.",
          tags: ["Pi-hole", "DNS", "DHCP", "Blocklists"],
        },
        {
          title: "Remote access",
          desc: "Tailscale between the hypervisor, the VMs, my laptop, and my phone. Subnet routing so the LAN is reachable from outside. TLS for internal services comes from Tailscale Serve.",
          tags: ["Tailscale", "WireGuard", "Subnet routing", "TLS"],
        },
        {
          title: "Containers",
          desc: "Docker on one VM, Portainer for the UI. Nginx Proxy Manager in front, plus a password vault, document store, monitoring, and a status page. Each service has its own compose file.",
          tags: ["Docker", "Portainer", "Nginx Proxy Manager", "Compose"],
        },
        {
          title: "Monitoring",
          desc: "Uptime Kuma checks services every minute and alerts when one fails. A Homepage dashboard reads container health from the Docker socket, next to CPU, memory, and disk.",
          tags: ["Uptime Kuma", "Homepage", "Health checks", "Alerting"],
        },
        {
          title: "Hardening",
          desc: "SSH keys only. The firewall denies by default. A UPS shuts the host down cleanly if the power goes, so a disk doesn't get torn up. Backups on a schedule, patches weekly.",
          tags: ["SSH keys", "Firewall", "UPS / NUT", "Backups"],
        },
      ],
    },
    projects: {
      label: "Work",
      heading: "Projects",
      desc: "Small tools and sites. The code is on GitHub.",
      viewGithub: "GitHub profile",
      code: "Code",
      live: "Live",
      codeAria: "source code on GitHub",
      liveAria: "live site",
      items: [
        {
          title: "Tinta",
          desc: "A Hungarian grammar notebook for English speakers: alphabet, vowel harmony, eighteen noun cases, verb conjugations, and everyday phrases. Interactive workbenches and practice drills. React and TypeScript, on Cloudflare Pages. Progress stays in the browser.",
          alt: "Tinta homepage, a Hungarian grammar notebook",
        },
        {
          title: "Hungary tracker",
          desc: "A checklist for the documents the Enter Hungary portal asks you to upload. I built it while I was doing the application. Progress stays in the browser.",
          alt: "Hungary tracker with saved document progress",
        },
        {
          title: "This site",
          desc: "React, TypeScript, and Vite, on Cloudflare Pages. English and Hungarian, light and dark. The contact form is a Pages Function.",
          alt: "This site, the homepage",
        },
      ],
    },
    about: {
      label: "Background",
      heading: "About",
      h3: "Finance first. Then the systems.",
      p1: "I started in finance: markets, credit, and a lot of spreadsheets. A bad number in that work costs real money, so I still look at systems the same way. What fails, what the figure actually means, and who has to trust it.",
      p2: "I live in Budapest. I have a family reunification visa, and will have work authorization soon. I write software when that's the right fix, and I run the machines it sits on. Through 2026 I kept a Proxmox lab at home: DNS, VPN, containers, monitoring, backups. The hardware came with me. I'll stand it back up once the home internet is in.",
      statFinance: "Years in finance",
      statBuilding: "Years building",
      statHere: "Budapest",
      statHereLabel: "reunification visa; authorization soon",
    },
    contact: {
      label: "Contact",
      heading: "Get in touch",
      desc: "Hiring in Budapest, or you want to talk about infrastructure or fintech? Send a note.",
      detailsHeading: "Details",
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      locationLabel: "Location",
      locationValue: "Budapest, Hungary",
      workRightsLabel: "Work status",
      workRightsValue: "Family reunification visa; work authorization soon",
      languagesLabel: "Languages",
      languagesValue: "English, fluent · Hungarian, A1–A2 and learning",
      availabilityHeading: "Availability",
      availabilityDesc:
        "I live in Budapest. I have a family reunification visa, and will have work authorization soon. On-site or hybrid for infrastructure, systems administration, or fintech. Remote is fine too.",
      labelName: "Name",
      labelEmail: "Email",
      labelSubject: "Subject",
      labelMessage: "Message",
      placeholderName: "Your name",
      placeholderEmail: "you@example.com",
      placeholderSubject: "What is this about?",
      placeholderMessage: "The role, the team, or whatever you wanted to ask.",
      submit: "Send message",
      submitting: "Sending...",
      successMsg: "Message sent. I'll get back to you.",
      mailtoMsg: "Your mail app should open with the message. If it didn't, write to",
      mailtoSubject: "Contact from",
      errRequired: "Name, email, and a message are required.",
      errEmail: "That email address doesn't look valid.",
      errLength: "That's too long. Shorten it and try again.",
      errGeneric: "That didn't send. Try again in a minute.",
    },
    footer: {
      email: "Email",
      backToTop: "Back to top",
    },
  },

  hu: {
    nav: {
      skills: "Készségek",
      homelab: "Homelab",
      projects: "Projektek",
      about: "Rólam",
      contact: "Kapcsolat",
    },
    hero: {
      badge: "Budapest · nyitott vagyok infrastruktúra- és fintech-munkára",
      eyebrow: "Linux, hálózatok és szoftver a pénzügyi adatok körül.",
      desc: "Öt évet töltöttem a pénzügyben, főleg kockázattal és piacokkal. Linuxot, virtualizációt és hálózatot üzemeltetek, és akkor írok szoftvert, ha a táblázat már nem a jó eszköz. Budapesten élek. Családegyesítési vízumom van, és hamarosan munkavállalási jogosultságom lesz.",
      cta: "Írj rám",
      viewProjects: "Projektek",
      downloadCv: "Önéletrajz",
      availabilityLabel: "Nyitott",
      portraitNote: "Magyarország",
      portraitAlt: "Jack Rentschler portréja",
      deskTitle: "Röviden",
      metricsTitle: "Kiemelt adatok",
      metrics: [
        { value: "5+ év", label: "pénzügy, kockázat, piacok" },
        { value: "3+ év", label: "szoftver" },
        { value: "Magyarország", label: "családegyesítési vízum; hamarosan jogosultság" },
      ],
      signals: [
        {
          label: "Üzemeltetés",
          value: "Proxmox, Linux",
          detail: "DNS, VPN, konténerek, mentések.",
        },
        {
          label: "Fejlesztés",
          value: "TypeScript, Python",
          detail: "React oldalak, CLI-k, kisebb API-k.",
        },
        {
          label: "Előtte",
          value: "Pénzügy",
          detail: "Kockázat, hitel, piaci adatok.",
        },
        {
          label: "Keresek",
          value: "Budapest",
          detail: "Helyszíni vagy hibrid. A távmunka is jó.",
        },
      ],
    },
    skills: {
      label: "Készségek",
      heading: "Amit használok",
      desc: "Először az infrastruktúra, aztán a szoftver, előtte pedig a pénzügy. Ami itt van, azt vagy futtattam, vagy munkában használtam.",
      items: [
        {
          title: "Linux és virtualizáció",
          desc: "Proxmox egy saját gépen. LXC és KVM, pillanatkép minden változtatás előtt, alatta Debian.",
          tags: ["Proxmox VE", "LXC", "KVM", "Linux", "Debian"],
        },
        {
          title: "Hálózat",
          desc: "DNS és DHCP a saját hálózatomon, Tailscale a távoli eléréshez, útválasztás és kapcsolás a CCNA-felkészülés mellett.",
          tags: ["DNS", "DHCP", "Tailscale", "WireGuard", "CCNA"],
        },
        {
          title: "Biztonság",
          desc: "Jelszó helyett SSH-kulcs, alapból tiltó tűzfal, a szolgáltatásoknak csak a szükséges jog. A Security+ anyagát tanulom.",
          tags: ["SSH kulcs", "Tűzfal", "Megerősítés", "Security+"],
        },
        {
          title: "Konténerek és felügyelet",
          desc: "Docker és Compose, elől Nginx Proxy Manager. Uptime Kuma riaszt, a mentés ütemezett, Portainer ha felületet akarok.",
          tags: ["Docker", "Compose", "Nginx Proxy Manager", "Uptime Kuma", "Portainer"],
        },
        {
          title: "Szoftver",
          desc: "Webre TypeScript és React, scriptekre és CLI-re Python. Van C, C++ és Java is korábbról. Node, ha az API kicsi maradhat.",
          tags: ["TypeScript", "React", "Python", "Node.js", "C/C++", "Java"],
        },
        {
          title: "Adat és pénzügy",
          desc: "SQL és Excel a számokra. Öt év hitel- és piaci kockázat, KYC és AML abból a munkából. Bloomberg Terminált is használtam.",
          tags: ["SQL", "Excel", "Hitelkockázat", "KYC / AML", "Bloomberg"],
        },
      ],
    },
    homelab: {
      label: "Infrastruktúra",
      heading: "Homelab",
      desc: "Egy Proxmox gép, amit a tervezéstől az üzemeltetésig magam csináltam. A Linuxról, a DNS-ről és a konténerekről a legtöbbet ebből tanultam.",
      statusLabel: "Állapot",
      statusValue:
        "2026-ig egy mini PC-n futott. A gép most Budapesten van. Az otthoni internet bekötése után állítom fel újra.",
      repoLink: "Az architektúra és az üzemeltetési leírás a GitHubon",
      items: [
        {
          title: "Virtualizáció",
          desc: "Proxmox VE, LXC és KVM ugyanazon a gépen. Változtatás előtt pillanatkép. A memóriát a mindig futó szolgáltatások és a csak néha indított labor-VM-ek között osztom.",
          tags: ["Proxmox VE", "LXC", "KVM", "Debian"],
        },
        {
          title: "DNS és szűrés",
          desc: "A Pi-hole a helyi hálózat feloldója. Szűrőlisták, belső nevek a gépeknek, és a router DHCP-je rá van állítva, hogy egy eszköz ne tudjon csendben mást használni.",
          tags: ["Pi-hole", "DNS", "DHCP", "Szűrőlisták"],
        },
        {
          title: "Távoli elérés",
          desc: "Tailscale a hipervizor, a VM-ek, a laptop és a telefonom között. Alhálózati útválasztással a helyi háló kívülről is elérhető. A belső szolgáltatások tanúsítványát a Tailscale Serve adja.",
          tags: ["Tailscale", "WireGuard", "Alhálózati útválasztás", "TLS"],
        },
        {
          title: "Konténerek",
          desc: "Docker egy VM-en, Portainer a felülethez. Elől Nginx Proxy Manager, mögötte jelszószéf, dokumentumtár, monitorozás és állapotoldal. Minden szolgáltatásnak saját compose-fájlja van.",
          tags: ["Docker", "Portainer", "Nginx Proxy Manager", "Compose"],
        },
        {
          title: "Monitorozás",
          desc: "Az Uptime Kuma percenként nézi a szolgáltatásokat, és szól, ha valamelyik leáll. A Homepage a Docker socketből olvassa a konténerek állapotát, a CPU, a memória és a lemez mellett.",
          tags: ["Uptime Kuma", "Homepage", "Állapotellenőrzés", "Riasztás"],
        },
        {
          title: "Megerősítés",
          desc: "Csak SSH-kulcs. A tűzfal alapból tilt. Szünetmentes táp szabályosan leállítja a gépet, ha elmegy az áram, hogy a lemez ne sérüljön. Mentés ütemezve, frissítés hetente.",
          tags: ["SSH kulcs", "Tűzfal", "UPS / NUT", "Mentések"],
        },
      ],
    },
    projects: {
      label: "Munkák",
      heading: "Projektek",
      desc: "Kisebb eszközök és oldalak. A kód a GitHubon van.",
      viewGithub: "GitHub-profil",
      code: "Kód",
      live: "Élő",
      codeAria: "forráskód a GitHubon",
      liveAria: "élő oldal",
      items: [
        {
          title: "Tinta",
          desc: "Magyar nyelvtani jegyzet angolul beszélőknek: ábécé, hangrendi illeszkedés, tizennyolc névszói eset, igeragozás és mindennapi kifejezések. Interaktív munkafelületek és gyakorlófeladatok. React és TypeScript, Cloudflare Pages-en. A haladás a böngészőben marad.",
          alt: "A Tinta kezdőlapja, egy magyar nyelvtani jegyzet",
        },
        {
          title: "Hungary tracker",
          desc: "Ellenőrzőlista az Enter Hungary portálhoz kért dokumentumokról. A saját ügyintézésem közben írtam. A haladás a böngészőben marad.",
          alt: "A Hungary tracker mentett dokumentumállapottal",
        },
        {
          title: "Ez az oldal",
          desc: "React, TypeScript és Vite, Cloudflare Pages-en. Angol és magyar, világos és sötét téma. A kapcsolatfelvételi űrlap egy Pages Function.",
          alt: "Ennek az oldalnak a kezdőlapja",
        },
      ],
    },
    about: {
      label: "Háttér",
      heading: "Rólam",
      h3: "Először a pénzügy. Aztán a rendszerek.",
      p1: "A pénzügyben kezdtem: piacok, hitel, sok táblázat. Ott egy rossz szám pénzbe kerül, és a rendszereket is így nézem. Mi romlik el, mit jelent a szám, és kinek kell megbíznia benne.",
      p2: "Budapesten élek. Családegyesítési vízumom van, és hamarosan munkavállalási jogosultságom lesz. Szoftvert írok, ha az a jó megoldás, és üzemeltetem a gépeket, amelyeken fut. 2026-ig otthon Proxmox labort tartottam: DNS, VPN, konténerek, monitorozás, mentések. A hardver velem jött. Az otthoni internet bekötése után állítom fel újra.",
      statFinance: "Év a pénzügyben",
      statBuilding: "Év fejlesztéssel",
      statHere: "Budapest",
      statHereLabel: "családegyesítési vízum; hamarosan jogosultság",
    },
    contact: {
      label: "Kapcsolat",
      heading: "Írj rám",
      desc: "Ha Budapesten keresel embert, vagy infrastruktúráról és fintechről van szó, írj.",
      detailsHeading: "Elérhetőségek",
      emailLabel: "E-mail",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      locationLabel: "Helyszín",
      locationValue: "Budapest, Magyarország",
      workRightsLabel: "Munkavállalás",
      workRightsValue: "Családegyesítési vízum; hamarosan munkavállalási jogosultság",
      languagesLabel: "Nyelvek",
      languagesValue: "Angol, folyékony · Magyar, A1–A2, tanulom",
      availabilityHeading: "Elérhetőség",
      availabilityDesc:
        "Budapesten élek. Családegyesítési vízumom van, és hamarosan munkavállalási jogosultságom lesz. Helyszíni vagy hibrid infrastruktúra, rendszergazdai vagy fintech munkára. A távmunka is megfelel.",
      labelName: "Név",
      labelEmail: "E-mail",
      labelSubject: "Tárgy",
      labelMessage: "Üzenet",
      placeholderName: "A neved",
      placeholderEmail: "you@example.com",
      placeholderSubject: "Miről van szó?",
      placeholderMessage: "A pozíció, a csapat, vagy amit kérdezni akartál.",
      submit: "Üzenet küldése",
      submitting: "Küldés...",
      successMsg: "Megkaptam. Válaszolok.",
      mailtoMsg: "Meg kell nyílnia a leveleződnek. Ha nem nyílik meg, írj ide:",
      mailtoSubject: "Kapcsolatfelvétel:",
      errRequired: "Kell a neved, az e-mail címed és az üzenet.",
      errEmail: "Ez az e-mail cím nem tűnik érvényesnek.",
      errLength: "Túl hosszú. Rövidítsd, és küldd el újra.",
      errGeneric: "Nem sikerült. Próbáld meg újra pár perc múlva.",
    },
    footer: {
      email: "E-mail",
      backToTop: "Vissza a tetejére",
    },
  },
};
