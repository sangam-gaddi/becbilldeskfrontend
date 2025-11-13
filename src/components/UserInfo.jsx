import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, CheckCircle, XCircle, Calendar, Clock, GraduationCap, BookOpen } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const UserInfo = ({ userData }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".info-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const infoItems = [
    {
      icon: Mail,
      label: "Email",
      value: userData.email,
    },
    {
      icon: userData.isVerified ? CheckCircle : XCircle,
      label: "Account Status",
      value: userData.isVerified ? "Verified" : "Not Verified",
    },
    {
      icon: Calendar,
      label: "Registered",
      value: new Date(userData.registeredAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
    },
    {
      icon: Clock,
      label: "Last Login",
      value: new Date(userData.lastLogin).toLocaleString('en-IN'),
    },
    {
      icon: GraduationCap,
      label: "Academic Year",
      value: `${userData.academicYear}${getOrdinalSuffix(userData.academicYear)} Year`,
    },
    {
      icon: BookOpen,
      label: "Semester",
      value: `Semester ${userData.sem}`,
    },
  ];

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-6 py-8">
      <div className="border-hsla rounded-md p-8 bg-gradient-to-br from-violet-300/5 to-blue-300/5">
        <p className="font-general text-xs uppercase text-blue-50 mb-6">
          Account Information
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {infoItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="info-item flex items-start gap-4"
              >
                <div className="bg-violet-300/10 p-3 rounded-lg">
                  <Icon className="w-5 h-5 text-violet-300" />
                </div>
                <div className="flex-1">
                  <p className="font-general text-xs uppercase text-blue-50/50 mb-1">
                    {item.label}
                  </p>
                  <p className="font-circular-web text-sm text-blue-50">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Admission ID */}
        <div className="mt-6 p-6 bg-violet-300/10 rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <span className="font-general text-xs uppercase text-blue-50/70">
              Admission ID
            </span>
            <span className="font-zentry text-2xl font-black text-violet-300">
              {userData.admissionId}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

function getOrdinalSuffix(num) {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return "st";
  if (j === 2 && k !== 12) return "nd";
  if (j === 3 && k !== 13) return "rd";
  return "th";
}

export default UserInfo;
