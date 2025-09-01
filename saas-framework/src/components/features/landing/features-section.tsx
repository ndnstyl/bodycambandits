import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Zap, BarChart, Lock, Cloud } from "lucide-react";

const features = [
  {
    icon: <Lock className="h-12 w-12" />,
    title: "Authentication",
    description: "Ready-to-use authentication and user management.",
  },
  {
    icon: <Zap className="h-12 w-12" />,
    title: "Payments",
    description: "Stripe integration for subscriptions and payments.",
  },
  {
    icon: <BarChart className="h-12 w-12" />,
    title: "Analytics",
    description: "Track user engagement and product metrics.",
  },
  {
    icon: <Cloud className="h-12 w-12" />,
    title: "API Management",
    description: "Manage your API with built-in documentation and key management.",
  },
];

export function FeaturesSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Features
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Everything you need to build a modern SaaS application.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                {feature.icon}
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
