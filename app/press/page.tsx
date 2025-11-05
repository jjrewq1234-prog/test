"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Briefcase, FileText, Users, Calendar, MapPin, Mail } from "lucide-react"

export default function PressPage() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null)

  const jobs = [
    {
      id: "md",
      title: "Medical Director (MD)",
      department: "의료진",
      location: "서울 본사",
      type: "정규직",
      description: "VOGUE 패션 브랜드의 의료 컨설팅 및 웰니스 프로그램을 총괄합니다.",
      requirements: [
        "의사면허증 소지자 (의학박사 또는 동등한 자격)",
        "패션/뷰티 업계 또는 웰니스 산업 경력 5년 이상",
        "의료진 관리 및 리더십 경험",
        "헬스케어 프로그램 개발 및 운영 경험",
        "우수한 커뮤니케이션 능력 및 영어 능력 (TOEIC 800점 이상)",
        "글로벌 의료 트렌드에 대한 이해",
        "패션과 웰니스를 연결하는 창의적 사고력",
      ],
      responsibilities: [
        "회사 웰니스 프로그램 전략 수립 및 실행",
        "의료진 채용 및 관리",
        "고객 건강 컨설팅 서비스 기획",
        "의료 관련 법규 준수 및 리스크 관리",
        "웰니스 관련 콘텐츠 개발 및 검토",
        "글로벌 의료 파트너십 구축",
      ],
      benefits: [
        "경쟁력 있는 연봉 및 성과급",
        "건강보험 및 4대보험",
        "연차 15일, 경력에 따른 추가 휴가",
        "교육비 지원 및 자기계발 지원",
        "패션 제품 할인 혜택",
        "유연한 근무 환경",
      ],
    },
    {
      id: "marketing",
      title: "Marketing Director",
      department: "마케팅",
      location: "서울 본사",
      type: "정규직",
      description: "브랜드 마케팅 전략을 수립하고 실행하는 핵심 리더를 모집합니다.",
      requirements: [
        "마케팅 또는 관련 분야 학사 학위 이상",
        "패션/럭셔리 브랜드 마케팅 경력 7년 이상",
        "디지털 마케팅 및 소셜 미디어 전문성",
        "글로벌 마케팅 경험",
        "데이터 분석 및 인사이트 도출 능력",
        "우수한 영어 능력 (비즈니스 레벨)",
      ],
      responsibilities: [
        "연간 마케팅 전략 수립 및 예산 관리",
        "브랜드 포지셔닝 및 메시징 개발",
        "디지털 마케팅 캠페인 기획 및 실행",
        "PR 및 미디어 관계 관리",
        "마케팅 팀 리더십",
        "브랜드 성과 분석 및 리포트",
      ],
      benefits: [
        "경쟁력 있는 연봉 및 보너스",
        "건강보험 및 4대보험",
        "연차 15일",
        "마케팅 교육비 지원",
        "패션 제품 할인 혜택",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight text-foreground">
            VOGUE
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
          >
            <ArrowLeft size={16} />
            홈으로
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-light tracking-tight leading-tight text-balance">
            Press & Careers
          </h1>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            VOGUE와 함께 성장할 인재를 찾고 있습니다. 우리는 패션과 혁신을 통해 세상을 더 아름답게 만들고자 합니다.
          </p>
        </div>
      </section>

      {/* Press Section */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 space-y-6">
            <h2 className="text-3xl font-light text-foreground">Press Release</h2>
            <p className="text-foreground/70 leading-relaxed">
              VOGUE의 최신 소식과 보도자료를 확인하세요. 언론 및 미디어 관계자분들을 위한 정보를 제공합니다.
            </p>
            <div className="pt-4">
              <button className="px-6 py-3 bg-foreground text-background font-medium rounded-lg hover:opacity-90 transition-opacity">
                보도자료 다운로드
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="px-6 py-12 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="text-accent" size={28} />
            <h2 className="text-4xl md:text-5xl font-light text-foreground">채용정보</h2>
          </div>
          <p className="text-foreground/60 mb-12 max-w-2xl">
            VOGUE는 열정적이고 창의적인 인재를 기다리고 있습니다. 함께 성장하고, 함께 성공하는 여정에 동참해주세요.
          </p>

          {/* Job Listings */}
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors cursor-pointer"
                onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-medium text-foreground mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-foreground/60 mb-4">
                      <div className="flex items-center gap-2">
                        <Users size={16} />
                        <span>{job.department}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{job.type}</span>
                      </div>
                    </div>
                    <p className="text-foreground/70">{job.description}</p>
                  </div>
                  <button className="px-6 py-3 border border-foreground/30 text-foreground font-medium rounded-lg hover:border-accent hover:text-accent transition-colors">
                    {selectedJob === job.id ? "접기" : "자세히 보기"}
                  </button>
                </div>

                {/* Job Details */}
                {selectedJob === job.id && (
                  <div className="mt-6 pt-6 border-t border-border space-y-6 animate-in fade-in slide-in-from-top-2">
                    {/* 자격 요건 */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <FileText className="text-accent" size={20} />
                        <h4 className="text-xl font-medium text-foreground">자격 요건</h4>
                      </div>
                      <ul className="space-y-2 pl-6">
                        {job.requirements.map((req, index) => (
                          <li key={index} className="text-foreground/70 list-disc">
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 주요 업무 */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Briefcase className="text-accent" size={20} />
                        <h4 className="text-xl font-medium text-foreground">주요 업무</h4>
                      </div>
                      <ul className="space-y-2 pl-6">
                        {job.responsibilities.map((resp, index) => (
                          <li key={index} className="text-foreground/70 list-disc">
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 혜택 */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Users className="text-accent" size={20} />
                        <h4 className="text-xl font-medium text-foreground">복리후생</h4>
                      </div>
                      <ul className="space-y-2 pl-6">
                        {job.benefits.map((benefit, index) => (
                          <li key={index} className="text-foreground/70 list-disc">
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 지원 버튼 */}
                    <div className="pt-4">
                      <button className="px-8 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
                        <Mail size={18} />
                        지원하기
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 text-center space-y-6">
            <h2 className="text-3xl font-light text-foreground">문의하기</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              채용 관련 문의사항이나 추가 정보가 필요하시면 언제든지 연락주세요.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="px-6 py-3 border border-foreground/30 text-foreground font-medium rounded-lg hover:border-accent hover:text-accent transition-colors">
                채용 문의: hr@vogue-fashion.com
              </button>
              <button className="px-6 py-3 border border-foreground/30 text-foreground font-medium rounded-lg hover:border-accent hover:text-accent transition-colors">
                보도 자료 문의: press@vogue-fashion.com
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border px-6 py-12">
        <div className="max-w-6xl mx-auto text-center text-sm text-foreground/50">
          <p>&copy; 2025 VOGUE Fashion. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

