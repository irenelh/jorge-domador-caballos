// JSON-LD
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Jorge Sánchez - Doma de Caballos",
    "image": "https://jorgeesanchez.com/assets/images/heroes/poster.webp",
    "description": "Domador de caballos profesional en Segovia. Doma de potros, corrección de vicios, asesoramiento en compra y clases de equitación.",
    "address": {
        "@type": "PostalAddress",
        "addressLocality": "Segovia",
        "addressRegion": "Castilla y León",
        "addressCountry": "ES"
    },
    "areaServed": ["Segovia", "Madrid", "Ávila", "Salamanca"],
    "url": "https://jorgeesanchez.com",
    "telephone": "+34XXXXXXXXX",
    "email": "jorgeesanchezji@gmail.com",
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Servicios de doma y entrenamiento equino",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Doma de potros",
                    "description": "Programa de 90-120 días para potros que nunca han sido montados o tienen experiencia mínima."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Corrección de vicios",
                    "description": "Programa mínimo de 60 días para caballos con problemas de comportamiento o miedos específicos."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Asesoramiento en compra/venta",
                    "description": "Servicio de asesoramiento con tarifa fija para evaluar caballos y evitar sorpresas desagradables."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Clases online",
                    "description": "Seguimiento mensual con videollamadas, evaluación de vídeos y plan personalizado para cada binomio."
                }
            }
        ]
    }
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "¿Qué hace un domador de caballos profesional como tú?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Un domador profesional no solo monta caballos. Mi trabajo consiste en ayudar al animal a entender, confiar y cooperar. Corrijo resabios, enseño desde cero o intervengo cuando el binomio caballo-jinete está roto. No sigo modas ni métodos vacíos: me baso en resultados, experiencia y sentido común."
            }
        },
        {
            "@type": "Question",
            "name": "¿Puedes trabajar con mi caballo aunque no viva en Segovia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí. Puedes traer tu caballo a mi finca o puedo desplazarme a provincias cercanas como Madrid, Ávila o Salamanca. También ofrezco asesoramiento online si el caso lo permite."
            }
        },
        {
            "@type": "Question",
            "name": "¿En cuánto tiempo se puede domar un caballo?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depende del caso. Hay caballos que necesitan un mes, otros tres o más. No vendo humo ni prometo milagros. Cada caballo tiene su proceso y lo importante es hacerlo bien desde el principio."
            }
        },
        {
            "@type": "Question",
            "name": "¿Puedes ayudar si mi caballo tiene miedo, manías o resabios?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí, precisamente ahí es donde más ayudo. Estoy especializado en corregir conductas problemáticas y enseñar a los propietarios cómo entender y manejar mejor a su caballo. No se trata solo de montar, sino de reconstruir la confianza."
            }
        },
        {
            "@type": "Question",
            "name": "¿Ofreces clases o formación para propietarios?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí, doy clases personalizadas solo a quien tiene su caballo en mi finca o necesita una intervención. También estoy desarrollando contenidos online para quienes buscan formarse de forma seria y práctica, sin perder tiempo en tonterías de redes sociales."
            }
        },
        {
            "@type": "Question",
            "name": "¿Cómo empiezo si nunca he domado un caballo?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Mi consejo es empezar bien desde el principio. Puedo ayudarte a elegir caballo, preparar el entorno y enseñarte todo lo necesario para que no cometas errores típicos. Si ya tienes uno, evaluamos juntos el punto de partida y trazamos un plan."
            }
        },
        {
            "@type": "Question",
            "name": "¿Me puedes ayudar a elegir y comprar un caballo?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí, ofrezco un servicio de asesoramiento para ayudarte a tomar una buena decisión. Evalúo contigo el tipo de caballo que necesitas, reviso opciones concretas si ya tienes alguna en mente y, si lo deseas, puedo acompañarte en el proceso para evitar errores caros o impulsivos."
            }
        },
        {
            "@type": "Question",
            "name": "¿Qué incluye una consultoría 1:1 contigo?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "En una consultoría individual analizamos tu caso concreto: caballo, entorno, objetivos o problemas específicos. Puede ser online o presencial si estás cerca. Te doy orientación clara, sin rodeos, para que sepas qué hacer y cómo avanzar con tu caballo desde ya."
            }
        }
    ]
};

export function loadSchemas() {
    const businessSchema = document.createElement('script');
    businessSchema.type = "application/ld+json";
    businessSchema.text = JSON.stringify(jsonLd);
    document.head.appendChild(businessSchema);

    const faqSchemaScript = document.createElement('script');
    faqSchemaScript.type = "application/ld+json";
    faqSchemaScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqSchemaScript);
}