"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  // provide a single source for the header image and guard rendering
  const headerImageSrc = "/contact.jpg";

  return (
    <>
      <div className="max-w-2xl mx-auto p-8 space-y-18">
        {/* Only render Image when a non-empty src is provided */}
        {headerImageSrc ? (
          <Image src={headerImageSrc} alt="contact" width={700} height={200} />
        ) : null}
      </div>
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        <Card className="shadow-none border-none">
          <CardContent className="p-6 space-y-4">
            <div className="flex gap-2 ">
              <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-semibold text-center">Mahevish LTD</h2>
                <p>
                  Feel free to contact us with any questions or concerns. You can use the form on our website
                  or email us directly. We appreciate your interest and look forward to hearing from you.
                </p>
                <div className="flex flex-col space-y-3 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>70 Spencer Road, Ilford, IG3 8PP, United Kingdom</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5 text-primary" />
                    <span>+44 7405641442</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-5 h-5 text-primary" />
                    <span>rmahevish3110@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="">
          <CardContent className="p-4 space-y-6">
            <h2 className="text-2xl font-semibold text-center">Get in Touch</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <Input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
              />
              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={handleChange}
              />
              <Textarea
                name="message"
                placeholder="Your Message"
                required
                value={formData.message}
                onChange={handleChange}
              />
              <Button type="submit" className="">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
        <div className="w-full h-84 rounded-lg overflow-hidden shadow-md">
          <iframe
            className="w-full h-full"
            src="https://maps.google.com/maps?q=70+Spencer+Road+Ilford+IG3+8PP&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </>
  );
}