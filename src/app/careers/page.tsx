import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ApplyModal, { ApplyButton } from '@/components/CareersApply';
import './careers.css';

export const metadata: Metadata = {
  title: 'Careers | RootStock Technology',
  description:
    'Join RootStock Technology: open roles and internships building embodied intelligence, computer vision and applied AI.',
  alternates: { canonical: '/careers' },
};

const responsibilities = [
  ['Sensor Integration', 'Configure and calibrate the Multi-Modal Sensor Fusion Array, including Time of Flight (ToF), Inductive (metal), Weight (HX711), and Ultrasonic sensors.'],
  ['Robotic Interfacing', 'Synchronize sensor data with the FANUC M-710iC/50 robotic controllers to enable real-time "pick and place" actions based on material classification.'],
  ['Middleware Development', "Develop software middleware for low-latency communication between GPU servers, NVIDIA Jetson AGX Orin edge units, and the conveyor's PLC/SCADA systems."],
  ['System Calibration', 'Perform high-precision calibration of 2D/3D vision systems to ensure accurate spatial coordinate mapping for the robotic end-effectors.'],
  ['On-Site Implementation', 'Supervise the physical installation and pilot runs at the NTPC NETRA facility, ensuring operational safety and system uptime of >98%.'],
];

const skills = [
  'Expertise in IoT protocols (SPI, I2C, GPIO) and embedded programming.',
  'Strong background in Industrial Automation, PLC/SCADA, or Robotics (FANUC/ROS).',
  'Experience with multi-sensor data fusion and real-time control loops.',
];

const tracks = [
  ['Frontend & Design', 'Work on Next.js, React, and creating intuitive user interfaces for complex AI systems.'],
  ['Backend & Middleware', 'Build scalable APIs, handle IoT communication, and optimize system performance.'],
  ['Data Science & AI', 'Contribute to our embodied intelligence models, OCR pipelines, and sensor fusion algorithms.'],
  ['Robotics & Hardware', 'Assist in integrating sensors, microcontrollers, and robotic arms for real-world deployment.'],
];

export default function CareersPage() {
  return (
    <div className="home-page cr">
      <Header activeSection="careers" />

      <main>
        {/* HERO */}
        <section className="cr-hero">
          <div className="b2b-container">
            <nav className="cr-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Careers</span>
            </nav>
            <p className="cr-eyebrow">Careers</p>
            <h1>
              Build the embodied intelligence <em>of the future.</em>
            </h1>
            <p className="cr-lede">
              Join us in building applied AI that works in real plants, classrooms and trading desks.
            </p>
            <div className="cr-acts">
              <a className="cr-btn cr-btn-dark" href="#roles">
                See open roles
              </a>
              <ApplyButton role="Intern" type="Intern" className="cr-btn cr-btn-line">
                Apply for an internship
              </ApplyButton>
            </div>
            <dl className="cr-count">
              <div><dt>1</dt><dd>full-time role open</dd></div>
              <div><dt>4</dt><dd>internship tracks</dd></div>
              <div><dt>5–7 days</dt><dd>typical response time</dd></div>
            </dl>
          </div>
        </section>

        {/* FULL TIME */}
        <section className="cr-sec" id="roles">
          <div className="b2b-container">
            <header className="cr-sec-h">
              <p className="cr-eyebrow">01 · Full time</p>
              <h2>Open positions</h2>
            </header>

            <article className="cr-role">
              <div className="cr-role-head">
                <div>
                  <h3>Project Associate: IoT &amp; Sensor Fusion</h3>
                  <ul className="cr-tags" aria-label="Role details">
                    <li>Project Associate-II</li>
                    <li>Full Time</li>
                    <li>On-Site</li>
                  </ul>
                  <p className="cr-focus">
                    <b>Focus area</b> Hardware Integration and Middleware Development
                  </p>
                </div>
                <ApplyButton role="Project Associate" type="Full Time" className="cr-btn cr-btn-dark">
                  Apply for this role
                </ApplyButton>
              </div>

              <div className="cr-role-body">
                <div>
                  <h4>Job responsibilities</h4>
                  <ol className="cr-resp">
                    {responsibilities.map(([t, d]) => (
                      <li key={t}>
                        <b>{t}</b>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="cr-skills">
                  <h4>Technical skills required</h4>
                  <ul>
                    {skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* INTERNSHIPS */}
        <section className="cr-sec cr-intern">
          <div className="b2b-container">
            <header className="cr-sec-h cr-sec-h-split">
              <div>
                <p className="cr-eyebrow">02 · Internships</p>
                <h2>Engineering &amp; research interns</h2>
                <p className="cr-sub">We are looking for passionate students to join our R&amp;D teams.</p>
              </div>
              <ApplyButton role="Intern" type="Intern" className="cr-btn cr-btn-teal">
                Apply for internship
              </ApplyButton>
            </header>

            <ul className="cr-tracks">
              {tracks.map(([t, d], i) => (
                <li key={t}>
                  <span className="cr-num">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="cr-cta-stage">
          <div className="b2b-container">
            <div className="cr-cta">
              <div>
                <p className="cr-eyebrow cr-eyebrow-lime">Don&apos;t see your role?</p>
                <h2>Ready to build the future?</h2>
                <p>Join our embodied intelligence team. Send a general application and tell us what you would like to work on.</p>
              </div>
              <ApplyButton role="Other" type="Full Time" className="cr-btn cr-btn-lime">
                Apply now <span aria-hidden="true">↗</span>
              </ApplyButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ApplyModal />
    </div>
  );
}
