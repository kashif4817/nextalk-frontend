import { Heart, Target, Users, Zap } from "lucide-react";
import StaticPageLayout from "../../components/StaticPageLayout";

const values = [
  {
    icon: Heart,
    title: "Privacy by Default",
    description: "We believe privacy is a fundamental right, not a premium feature. Every product decision starts with asking: does this protect our users?",
  },
  {
    icon: Target,
    title: "Simplicity First",
    description: "Great software should feel invisible. We obsess over removing complexity so your team can focus on what matters — communicating.",
  },
  {
    icon: Users,
    title: "Built for Teams",
    description: "From two-person startups to thousand-person enterprises, NexTalk scales with your team without sacrificing the personal touch.",
  },
  {
    icon: Zap,
    title: "Speed is a Feature",
    description: "Every millisecond counts. We've optimized every layer of our stack to deliver messages faster than you can blink.",
  },
];

const About = () => (
  <StaticPageLayout
    title="About NexTalk"
    subtitle="We're building the future of team communication — fast, private, and beautifully designed."
    badge="Company"
  >
    {/* Story */}
    <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 mb-10">
      <h2 className="text-xl font-semibold text-stone-900 mb-4">Our Story</h2>
      <div className="space-y-4 text-sm text-stone-500 leading-relaxed">
        <p>
          NexTalk was born from a simple frustration: every team chat tool forced us to choose between privacy and convenience, between speed and features. We believed teams shouldn't have to compromise.
        </p>
        <p>
          NexTalk is an independent project, built with React, Node.js, Socket.IO and Supabase.
        </p>
      </div>
    </div>

    {/* Values */}
    <h2 className="text-xl font-semibold text-stone-900 mb-5">Our Values</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {values.map((v) => (
        <div key={v.title} className="bg-white border border-stone-200 rounded-2xl p-6 hover:border-stone-300 hover:shadow-lg transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center mb-4">
            <v.icon className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="text-base font-semibold text-stone-900 mb-2">{v.title}</h3>
          <p className="text-sm text-stone-500 leading-relaxed">{v.description}</p>
        </div>
      ))}
    </div>
  </StaticPageLayout>
);

export default About;
