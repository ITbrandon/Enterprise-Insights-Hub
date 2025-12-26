import { memo } from "react";
import {
  HelpCircle,
  Book,
  MessageSquare,
  Mail,
  ExternalLink,
  Search,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const faqs = [
  {
    question: "How do I reset my password?",
    answer:
      "You can reset your password by going to Settings > Security > Password and clicking 'Change'. You'll receive an email with instructions to complete the reset.",
  },
  {
    question: "How do I enable two-factor authentication?",
    answer:
      "Navigate to Settings > Security and click 'Enable' next to Two-Factor Authentication. You can use an authenticator app or receive codes via SMS.",
  },
  {
    question: "Can I export my data?",
    answer:
      "Yes, you can export your data by going to Settings > Data & Privacy > Export Data. You'll receive a download link via email within 24 hours.",
  },
  {
    question: "How do I add team members?",
    answer:
      "Go to Users > Add User to invite new team members. You can set their role and permissions during the invitation process.",
  },
  {
    question: "What are the different user roles?",
    answer:
      "There are four roles: Admin (full access), Manager (manage team and data), User (standard access), and Viewer (read-only access).",
  },
];

const resources = [
  {
    title: "Documentation",
    description: "Comprehensive guides and API reference",
    icon: Book,
    link: "#",
  },
  {
    title: "Community Forum",
    description: "Connect with other users and share knowledge",
    icon: MessageSquare,
    link: "#",
  },
  {
    title: "Contact Support",
    description: "Get help from our support team",
    icon: Mail,
    link: "#",
  },
];

const HelpPage = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Help & Support
        </h1>
        <p className="text-sm text-muted-foreground">
          Find answers to common questions or get in touch with our team
        </p>
      </div>

      {/* Search */}
      <Card className="mx-auto max-w-2xl">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search for help..."
              className="h-12 pl-10 text-base"
            />
          </div>
        </CardContent>
      </Card>

      {/* Resources */}
      <div className="grid gap-4 md:grid-cols-3">
        {resources.map((resource) => (
          <Card
            key={resource.title}
            className="group cursor-pointer transition-colors hover:border-primary/50"
          >
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-2">
                  <resource.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium group-hover:text-primary">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {resource.description}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Frequently Asked Questions
          </CardTitle>
          <CardDescription>
            Quick answers to common questions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Still Need Help */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="flex flex-col items-center gap-4 py-8 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <h3 className="text-lg font-semibold">Still need help?</h3>
            <p className="text-sm text-muted-foreground">
              Our support team is available 24/7 to assist you with any
              questions or issues.
            </p>
          </div>
          <Button className="gap-2">
            Contact Support
            <ChevronRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default memo(HelpPage);
