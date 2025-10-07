'use client';
import React, { useState } from 'react';

export default function PeoplePage() {
  const [isSpanish, setIsSpanish] = useState(false);

  // ---- LAB STAFF ----
  const labStaff = [
    {
      name: 'Sofia Adame',
      role: 'Project Coordinator',
      bioEn:
        'Sofia Adame, a recent University of Pittsburgh graduate in Psychology and Anthropology, combines her leadership in Latinx advocacy and research experience addressing femicides and gender-based violence across Latin America.',
      bioEs:
        'Sofía Adame, graduada reciente de la Universidad de Pittsburgh en Psicología y Antropología, combina su liderazgo en defensa Latinx y su experiencia en investigación sobre feminicidios y violencia de género en América Latina.',
    },
    {
      name: 'Amelia Leonard',
      role: 'Administrative Research Assistant',
      bioEn:
        'Amelia Leonard is a senior at the University of Pittsburgh majoring in Psychology with a minor in Economics. She contributes to gender diversity advocacy and supports CREAR Lab’s research coordination.',
      bioEs:
        'Amelia Leonard es estudiante de último año en la Universidad de Pittsburgh, con especialización en Psicología y una menor en Economía. Contribuye a la defensa de la diversidad de género y apoya la coordinación de investigación del CREAR Lab.',
    },
    {
      name: 'Ashley Lopez',
      role: 'Lab Manager',
      bioEn:
        'Ashley Lopez, a recent NYU graduate with a B.A. in Psychology and M.A. in Industrial/Organizational Psychology, studies how social support influences academic and workplace outcomes for marginalized communities.',
      bioEs:
        'Ashley López, graduada reciente de NYU con una licenciatura en Psicología y una maestría en Psicología Industrial/Organizacional, estudia cómo el apoyo social influye en los resultados académicos y laborales de las comunidades marginadas.',
    },
  ];

  // ---- GRADUATE STUDENT RESEARCHERS ----
  const gradResearchers = [
    {
      name: 'Sydni Davila, B.S., B.A.',
      role: 'Graduate Student Researcher',
      bioEn:
        'Sydni’s research examines how adverse childhood experiences affect interpersonal difficulties, psychopathology, and brain development. She aims to become a Clinical or Developmental Psychologist working with underrepresented populations.',
      bioEs:
        'La investigación de Sydni examina cómo las experiencias adversas en la infancia afectan las dificultades interpersonales, la psicopatología y el desarrollo cerebral. Aspira a convertirse en Psicóloga Clínica o del Desarrollo trabajando con poblaciones subrepresentadas.',
    },
    {
      name: 'Patrick Quintero, B.A.',
      role: 'Graduate Student Researcher',
      bioEn:
        'Patrick investigates how polyvictimization impacts adolescent mental health, focusing on protective factors like education and social support that buffer against violence and adversity.',
      bioEs:
        'Patrick investiga cómo la polivictimización afecta la salud mental adolescente, enfocándose en factores protectores como la educación y el apoyo social que mitigan los efectos de la violencia y la adversidad.',
    },
    {
      name: 'Courtney Medina, B.A.',
      role: 'Graduate Student Researcher',
      bioEn:
        'Courtney studies sociocultural influences on romantic and sexual experiences during adolescence and how these shape well-being among youth of color and queer youth.',
      bioEs:
        'Courtney estudia las influencias socioculturales en las experiencias románticas y sexuales durante la adolescencia y cómo estas moldean el bienestar de jóvenes de color y jóvenes queer.',
    },
  ];

  // ---- POST-BACCALAUREATE RESEARCHERS ----
  const postBaccs = [
    {
      name: 'Angela Martinez, B.S.',
      role: 'Post-Baccalaureate Fellow',
      bioEn:
        'Angela Martinez is a Hot Metal Bridge Fellow at the University of Pittsburgh with a B.S. in Biomedical Sciences and Psychology from UTRGV. She is passionate about health and neuropsychology research.',
      bioEs:
        'Angela Martínez es becaria Hot Metal Bridge en la Universidad de Pittsburgh con una licenciatura en Ciencias Biomédicas y Psicología de UTRGV. Le apasiona la investigación en salud y neuropsicología.',
    },
    {
      name: 'Yadira Estrada, B.S., M.S.W.',
      role: 'Post-Baccalaureate Researcher',
      bioEn:
        'Yadira studies how adverse childhood experiences affect brain and behavioral development and how policy and family contexts influence well-being. She aspires to become a Clinical Psychologist.',
      bioEs:
        'Yadira estudia cómo las experiencias adversas en la infancia afectan el desarrollo cerebral y conductual y cómo las políticas y los contextos familiares influyen en el bienestar. Aspira a convertirse en Psicóloga Clínica.',
    },
  ];

  // ---- UNDERGRADUATE RESEARCH ASSISTANTS ----
  const undergrads = [
    {
      name: 'Grace Elena Dupree',
      role: 'Student Research Assistant',
      bioEn:
        'Grace is a third-year nursing student passionate about psychiatric care and supporting underserved communities. She is multilingual and plans to become a psychiatric nurse practitioner.',
      bioEs:
        'Grace es estudiante de tercer año de enfermería, apasionada por la atención psiquiátrica y por apoyar a comunidades desatendidas. Es multilingüe y planea convertirse en enfermera psiquiátrica.',
    },
    {
      name: 'Maeve López',
      role: 'Student Research Assistant',
      bioEn:
        'Maeve, a Cuban-American psychology major, is passionate about sustainability and equitable access to mental and physical health resources in marginalized communities.',
      bioEs:
        'Maeve, estudiante cubanoamericana de psicología, siente pasión por la sostenibilidad y el acceso equitativo a los recursos de salud mental y física en comunidades marginadas.',
    },
    {
      name: 'Nikita Sundaram',
      role: 'Student Research Assistant',
      bioEn:
        'Nikita is a sophomore majoring in Psychology with a minor in Sociology. She plans to pursue a career in clinical psychology and contribute to mental health research.',
      bioEs:
        'Nikita es estudiante de segundo año con especialización en Psicología y una menor en Sociología. Planea seguir una carrera en psicología clínica y contribuir a la investigación en salud mental.',
    },
    {
      name: 'Yakahiris Vazquez',
      role: 'Student Research Assistant',
      bioEn:
        'Yakahiris is a first-generation Mexican American pursuing a B.S. in Applied Developmental Psychology. She is passionate about working with immigrant families in school-based therapy settings.',
      bioEs:
        'Yakahiris es una mexicana estadounidense de primera generación que cursa una licenciatura en Psicología del Desarrollo Aplicada. Le apasiona trabajar con familias inmigrantes en entornos terapéuticos escolares.',
    },
  ];

  // ---- INTERNATIONAL RESEARCH ASSISTANTS ----
  const internationals = [
    {
      name: 'Citlali Aguilar Mora',
      role: 'Research Assistant – Universidad Michoacana',
      bioEn:
        'Citlali is a psychology student in Uruapan, Michoacán. Her research interests include neuropsychology and educational psychology.',
      bioEs:
        'Citlali es estudiante de psicología en Uruapan, Michoacán. Sus intereses de investigación incluyen neuropsicología y psicología educativa.',
    },
    {
      name: 'Unnati Khanna',
      role: 'Post-Baccalaureate Researcher – India',
      bioEn:
        "Unnati Khanna, from Delhi, India, recently completed her bachelor's in Psychology. Her work explores child development and family health in diverse cultural contexts.",
      bioEs:
        'Unnati Khanna, de Delhi, India, completó recientemente su licenciatura en Psicología. Su trabajo explora el desarrollo infantil y la salud familiar en contextos culturales diversos.',
    },
  ];

  // ---- CARD COMPONENT ----
  const renderSection = (titleEn: string, titleEs: string, data: any[]) => (
    <section className="mb-16">
      <h2 className="text-2xl font-semibold mb-8 text-gray-700 text-center">
        {isSpanish ? titleEs : titleEn}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {data.map((person) => (
          <div
            key={person.name}
            className="relative group bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300 border border-gray-100"
          >
            <div className="h-40 w-40 mx-auto bg-gradient-to-tr from-[#C9E9FF] via-[#EAF8D9] to-[#F9E0E3] rounded-full mb-4 flex items-center justify-center text-gray-500 text-sm font-medium">
              Photo
            </div>
            <h3 className="text-lg font-semibold text-center text-gray-800">
              {person.name}
            </h3>
            <p className="text-sm text-center text-gray-600 mb-2">
              {person.role}
            </p>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 rounded-2xl flex items-center justify-center text-center px-4 py-6 transition duration-300">
              <p className="text-sm text-gray-700">
                {isSpanish ? person.bioEs : person.bioEn}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  // ---- PAGE RETURN ----
  return (
    <main className="px-6 py-20 max-w-7xl mx-auto text-gray-800">
      {/* Language Toggle */}
      <div className="flex justify-end mb-8">
        <button
          onClick={() => setIsSpanish(!isSpanish)}
          className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          {isSpanish ? 'English' : 'Español'}
        </button>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-12">
        {isSpanish ? 'Conoce a Nuestro Equipo' : 'Meet Our Team'}
      </h1>

      {renderSection('Lab Staff', 'Personal del Laboratorio', labStaff)}
      {renderSection(
        'Graduate Student Researchers',
        'Estudiantes de Posgrado Investigadores',
        gradResearchers
      )}
      {renderSection(
        'Post-Baccalaureate Researchers',
        'Investigadores Post-Bachillerato',
        postBaccs
      )}
      {renderSection(
        'Undergraduate Research Assistants',
        'Asistentes de Investigación de Pregrado',
        undergrads
      )}
      {renderSection(
        'International Research Assistants',
        'Asistentes Internacionales de Investigación',
        internationals
      )}
    </main>
  );
}
