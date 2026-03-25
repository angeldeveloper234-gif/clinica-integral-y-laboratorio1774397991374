export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
            m2Built?: string;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    contact: {
        address: string;
        phone: string;
        email: string;
        googleMapsEmbed?: string;
    };
    team: {
        leadDoctors: string;
        badgeText: string;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    branding: {
        name: "Clínica Integral y Laboratorio Dental Tulum",
        slogan: "Tu sonrisa merece el mejor cuidado profesional en Tulum",
        logo: "Clínica Tulum",
        trade: "Odontología y Laboratorio",
    },
    supabase: {
        url: "",
        anonKey: "",
    },
    analytics: {
        webhookUrl: "",
    },
    bookingUrl: "/contact",
    paymentLink: "",
    googleMapsReviewUrl: "",
    dynamicContent: {
        city: "Tulum",
        localAnchor: "Villas Tulum",
        stats: {
            projectsDone: 3500,
            experienceYears: 15,
            happyClients: 3400,
            m2Built: "100%"
        },
        specialization: {
            title: "Laboratorio Dental Propio",
            pain: "¿Cansado de esperar semanas por tus prótesis?",
            ego: "Recupera tu sonrisa en tiempo récord",
            hook: "Calidad y rapidez garantizada bajo un mismo techo"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico",
                desc: "Evaluación integral con el Dr. Carlos Mora para identificar tus necesidades con precisión."
            },
            {
                step: "02",
                title: "Estrategia",
                desc: "Diseño de tratamiento optimizado gracias a nuestro laboratorio interno."
            },
            {
                step: "03",
                title: "Resolución",
                desc: "Resultados estéticos, funcionales y duraderos en tiempos récord."
            }
        ],
        pricing: {
            basic: "Limpieza desde $800 MXN",
            comprehensive: "Valoración Integral",
            retainer: "Planes de Ortodoncia"
        }
    },
    services: [
        {
            id: "01",
            icon: "🦷",
            title: "Laboratorio Dental Propio",
            problem: "Tiempos de espera largos en prótesis.",
            agitation: "Nadie quiere estar sin dientes por semanas.",
            solve: "Reparaciones y prótesis en tiempo récord con control de calidad directo.",
            price: "Cotización Directa"
        },
        {
            id: "02",
            icon: "🛡️",
            title: "Odontología General",
            problem: "Acumulación de sarro y caries.",
            agitation: "Problemas simples que se vuelven costosos si se ignoran.",
            solve: "Limpiezas, resinas y diagnósticos integrales.",
            price: "Accesible"
        },
        {
            id: "03",
            icon: "✨",
            title: "Estética Dental",
            problem: "Dientes manchados o desgastados.",
            agitation: "Tu sonrisa impacta tu confianza personal.",
            solve: "Diseño de sonrisa y blanqueamiento profesional.",
            price: "Valoración"
        },
        {
            id: "04",
            icon: "🚑",
            title: "Urgencias",
            problem: "Dolor agudo o fracturas.",
            agitation: "El dolor dental no puede esperar.",
            solve: "Atención prioritaria para dolor o fracturas dentales.",
            price: "Prioridad"
        }
    ],
    testimonials: [
        {
            name: "Jessica Villaseca",
            role: "Paciente",
            text: "El doctor es muy amable y profesional, a costos accesibles. Lo recomiendo!",
            tags: ["Amabilidad", "Costos"]
        },
        {
            name: "InvestorNabil",
            role: "Paciente Internacional",
            text: "Really good experience. The dentist was very kind and professional. He fixed my teeth well and saved 4k.",
            tags: ["Ahorro", "Calidad"]
        },
        {
            name: "Yazmín Domínguez",
            role: "Paciente",
            text: "Me atendieron muy bien, un servicio excelente, limpieza y cuidado, mi primer consulta fue gratis.",
            tags: ["Servicio", "Gratis"]
        }
    ],
    demoUser: {
        name: "Recepción",
        email: "contacto@dental-tulum.com",
        whatsapp: "+529841251261"
    },
    features: {
        showGallery: false,
        showProducts: false,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },
    contact: {
        address: "Calle 15, Lt. 3A, Mz. 13, Villas Tulum, 77764 Tulum, Q.R.",
        phone: "+52 984 125 1261",
        email: "contacto@dental-tulum.com",
        googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.123456789!2d-87.4523286!3d20.2162848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4fd10f3ec50fb5%3A0x58dea4c35fb31e5b!2sCl%C3%ADnica%20Integral%20y%20Laboratorio%20Dental%20Tulum!5e0!3m2!1ses!2smx!4v1234567890"
    },
    team: {
        leadDoctors: "Dr. Carlos Mora Esparza",
        badgeText: "Dr. Carlos Mora"
    },
    gallery: [],
    products: []
};