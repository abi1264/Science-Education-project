
"use client";

import Container from "@/app/components/shared/Container";
import Image from "next/image";
import Header from "@/app/components/shared/Header";
import Footer from "@/app/components/shared/Footer";
import {
  BookOpen,
  GraduationCap,
  FlaskConical,
  ArrowUpRight,
  FileText,
} from "lucide-react";

const classes = [
  {
    id: 9,
    title: "Class 9 Science",
    description:
      "Explore chapter-wise science notes, important concepts, diagrams, formulas, and exam preparation materials for Class 9.",
    topics: [
      "Physics",
      "Chemistry",
      "Biology",
      "Environment and Earth Science",
    ],
    folderId: "1-kGoE0wMfPAtRE4F8DUaZ-W-H0Xhkr1x",
    bgColor: "bg-[#E0F3FF]",
    iconColor: "text-blue-600",
    buttonColor: "bg-blue-600 hover:bg-blue-700",
  },
  {
    id: 10,
    title: "Class 10 Science",
    description:
      "Prepare for your SEE examination with chapter-wise notes, important questions, diagrams, formulas, and revision materials.",
    topics: [
      "Physics",
      "Chemistry",
      "Biology",
      "Environment and Earth Science",
    ],
    folderId: "1CEQ61Qqi5zNpsL5grihFQxWD_BgU7lX6",
    bgColor: "bg-[#DDF2DC]",
    iconColor: "text-green-600",
    buttonColor: "bg-green-600 hover:bg-green-700",
  },
];

const additionalMaterials = [
  {
    id: 9,
    title: "Class 9 Additional Materials",
    description:
      "Explore additional learning resources to strengthen your understanding and improve your exam preparation.",
    materials: [
      "Model Questions",
      "Practice Sets",
      "Worksheets",
      "Revision Materials",
      "Important Questions",
    ],
    folderId: "1Ig6p5uMNZE1Yk2i-HvLvr7wak-G2ca06",
    bgColor: "bg-[#FFF1DF]",
    iconColor: "text-orange-600",
    buttonColor: "bg-orange-600 hover:bg-orange-700",
  },
  {
    id: 10,
    title: "Class 10 Additional Materials",
    description:
      "Get ready for your SEE examination with model questions, practice sets, and other supplementary resources.",
    materials: [
      "SEE Model Questions",
      "SEE Practice Sets",
      "Previous Year Questions",
      "Revision Materials",
      "Important Questions",
    ],
    folderId: "1-tNamRrP1qgLFdsy3Xh-MXrTYPdNI1Xe",
    bgColor: "bg-[#F0E8FF]",
    iconColor: "text-purple-600",
    buttonColor: "bg-purple-600 hover:bg-purple-700",
  },
];

export default function Homepage() {
  function handleNotes(folderId: string) {
    if (!folderId || folderId.startsWith("YOUR_")) {
      alert("Materials will be available soon!");
      return;
    }

    window.open(
      `/pdf/${folderId}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <Container>
      <Header />

      <main className="mt-5 mb-5 px-5">
        {/* Hero Section */}
        <section className="py-8">
          <div className="flex flex-col-reverse items-center justify-between gap-8 md:flex-row">
            <div className="flex flex-col gap-5 md:max-w-xl">
              <div className="font-semibold text-gray-600">
                Making Science easier to understand, learn, and explore.
              </div>

              <h1 className="text-4xl font-bold text-blue md:text-5xl">
                Science Notes
              </h1>

              <p className="text-sm leading-7 text-text-ash md:text-lg">
                Access organized, chapter-wise Science notes for Class 9 and
                Class 10. Learn concepts, understand scientific principles,
                practice important questions, and prepare confidently for
                your examinations.
              </p>

              <div className="grid grid-cols-1 gap-3 py-1 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-text-blue p-4 text-center font-bold text-white">
                  Chapter-wise Notes
                </div>

                <div className="rounded-2xl border border-gray-200 bg-text-blue p-4 text-center font-bold text-white">
                  Exam Preparation
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <Image
                src="/homepage_computer.png"
                alt="Science learning and study materials"
                width={500}
                height={500}
                priority
                className="mx-auto h-64 w-full object-contain md:h-80"
              />
            </div>
          </div>
        </section>

        {/* Science Notes Section */}
        <section className="py-8">
          <div className="mb-6 flex flex-col gap-2">
            <h2 className="text-3xl font-bold text-text-blue">
              Choose Your Class
            </h2>

            <p className="text-lg text-text-ash">
              Select your class to access Science notes and study materials.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {classes.map((item) => (
              <div
                key={item.id}
                className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Card Header */}
                <div className="mb-5 flex items-center justify-between">
                  <div
                    className={`flex size-14 items-center justify-center rounded-2xl ${item.bgColor}`}
                  >
                    <GraduationCap
                      className={`size-8 ${item.iconColor}`}
                    />
                  </div>

                  <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-600">
                    Grade {item.id}
                  </span>
                </div>

                {/* Card Content */}
                <h3 className="mb-3 text-2xl font-bold text-[#193358]">
                  {item.title}
                </h3>

                <p className="mb-5 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                {/* Topics */}
                <div className="mb-6">
                  <h4 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                    <BookOpen className="size-5" />
                    What you will find
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {item.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <button
                  onClick={() => handleNotes(item.folderId)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white transition-all duration-300 cursor-pointer ${item.buttonColor}`}
                >
                  <FlaskConical className="size-5" />
                  Explore Science Notes
                  <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Study Materials Section */}
        <section className="py-8">
          <div className="mb-6 flex flex-col gap-2">
            <h2 className="text-3xl font-bold text-text-blue">
              Additional Study Materials
            </h2>

            <p className="text-lg text-text-ash">
              Practice more, revise better, and prepare confidently for your exams.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {additionalMaterials.map((item) => (
              <div
                key={item.id}
                className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Card Header */}
                <div className="mb-5 flex items-center justify-between">
                  <div
                    className={`flex size-14 items-center justify-center rounded-2xl ${item.bgColor}`}
                  >
                    <BookOpen className={`size-8 ${item.iconColor}`} />
                  </div>

                  <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-600">
                    Grade {item.id}
                  </span>
                </div>

                {/* Card Content */}
                <h3 className="mb-3 text-2xl font-bold text-[#193358]">
                  {item.title}
                </h3>

                <p className="mb-5 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                {/* Materials */}
                <div className="mb-6">
                  <h4 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                    <FileText className="size-5" />
                    Available Resources
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {item.materials.map((material) => (
                      <span
                        key={material}
                        className="rounded-full border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600"
                      >
                        {material}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <button
                  onClick={() => handleNotes(item.folderId)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white transition-all duration-300 cursor-pointer ${item.buttonColor}`}
                >
                  <BookOpen className="size-5" />
                  Explore Additional Materials
                  <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Section */}
        <section className="mb-8 rounded-3xl bg-[#E0F3FF] px-6 py-8 text-center md:px-12">
          <h2 className="mb-3 text-2xl font-bold text-[#193358]">
            Learn Science with Confidence!
          </h2>

          <p className="mx-auto max-w-2xl leading-7 text-gray-600">
            Science is not just about memorizing facts. Understand the
            concepts, explore how things work, and build a strong foundation
            for your future studies.
          </p>
        </section>
      </main>

      <Footer />
    </Container>
  );
}
