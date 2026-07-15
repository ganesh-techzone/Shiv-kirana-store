import type { Testimonial } from "../types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "सुनिता पाटील",
    location: { mr: "ब्रह्मणगाव", en: "Brahmangaon" },
    quote: {
      mr: "शिव किराणा स्टोअरमधून गेली अनेक वर्षे खरेदी करत आहे. सर्व वस्तू ताज्या आणि दर्जेदार असतात, आणि दुकानदार खूप प्रेमळ आहेत.",
      en: "I've been shopping at Shiv Kirana Store for many years. Everything is fresh and good quality, and the owner is always warm and helpful.",
    },
    rating: 5,
  },
  {
    id: "t2",
    name: "रमेश जाधव",
    location: { mr: "ब्रह्मणगाव", en: "Brahmangaon" },
    quote: {
      mr: "इथला चिकन मसाला आणि मटण मसाला अगदी खास चवीचा आहे. एकदा वापरून पाहिल्यावर दुसरीकडे जावेसे वाटत नाही.",
      en: "The chicken and mutton masala here have a truly special taste. Once you try it, you won't want to shop anywhere else.",
    },
    rating: 5,
  },
  {
    id: "t3",
    name: "अंजली शिंदे",
    location: { mr: "जवळचे गाव", en: "Nearby village" },
    quote: {
      mr: "दुकानात सर्व दैनंदिन गरजेच्या वस्तू एकाच ठिकाणी मिळतात. किंमतही वाजवी आणि सेवा जलद आहे.",
      en: "All daily essentials are available under one roof. Prices are fair and the service is quick.",
    },
    rating: 5,
  },
  {
    id: "t4",
    name: "विजय कुलकर्णी",
    location: { mr: "ब्रह्मणगाव", en: "Brahmangaon" },
    quote: {
      mr: "किशोर मोरे साहेबांची सेवा वृत्ती खरोखर कौतुकास्पद आहे. गरज पडेल तेव्हा फोन केला तरी वस्तू घरपोच मिळते.",
      en: "Kishor More's service attitude truly deserves praise. Even a quick call gets essentials delivered home when needed.",
    },
    rating: 5,
  },
];
