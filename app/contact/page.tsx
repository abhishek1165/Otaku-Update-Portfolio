"use client";
import React from 'react'
import {useEffect ,useState} from 'react'
import {contactPageStyles} from '@/public/dummyStyles'
import emailjs from '@emailjs/browser'
import { WavyBackground } from '../components/ui/wavy-background';
import { toast } from 'sonner';

const ContactPage = () => {

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    subject:"",
    message:"",
  })

  const [focused,setFocused] = useState<string|null>(null);
  const[sending ,setSending]= useState(false);

  useEffect(()=>{
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }

  },[])

  const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();
    setSending(true);

    const templateParams={
      from_name: formData.name,
      from_email: formData.email,
      reply_to: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try{
      if(!serviceId || !templateId || !publicKey){
        throw new Error("EmailJS environment variables are not defined");
      }
      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      toast.success("Message sent!", {
        description: "I'll get back to you as soon as possible.",
        duration: 4000,
      });
      setFormData({
        name:"",
        email:"",
        subject:"",
        message:"",
      });
      setFocused(null);
    }catch(error){
      console.error("Error sending email:", error);
      toast.error("Failed to send message", {
        description: "Something went wrong. Please try again or email me directly.",
        duration: 5000,
      });
    }
    finally{
      setSending(false);
    }
  }

  const handleChange=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
    const {name,value}=e.target;
    setFormData((prevData)=>{  
      return {
        ...prevData,
        [name]:value,
      };
    });
  }

  const getLabelClass=(fieldName:string)=>{
   const baseClass=contactPageStyles.formLabelBase;
   const focusedClass= focused===fieldName || formData[fieldName as keyof typeof formData]?
    contactPageStyles.formLabelFocused:contactPageStyles.formLabelUnfocused;
    return `${baseClass} ${focusedClass}`;
  } 
  return (
    <div className={`${contactPageStyles.pageContainer} pb-24 md:pb-12`}>
      <div className={contactPageStyles.contentContainer}>
        <div className={contactPageStyles.formOuterContainer}>
          {/* Subtle radial mask overlay — sits on top of wavy bg */}
          <div className={contactPageStyles.backgroundOverlay} />

          {/* WavyBackground wraps ALL visible content as children */}
          <WavyBackground
            colors={["#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee"]}
            waveWidth={50}
            backgroundFill="black"
            blur={20}
            speed="fast"
            waveOpacity={0.5}
            className="w-full"
          >
            <div className={contactPageStyles.headerContainer}>
              <h1 className={contactPageStyles.headerTitle}>
                Contact Me
              </h1>
              <p className={contactPageStyles.headerSubtitle}>
                Have questions or want to work together? I&apos;d love to hear from you!
              </p>
            </div>
            <div className={contactPageStyles.contactMethodsGrid}>
               <a
              href="mailto:abhishekkachhap9471@gmail.com"
              className={contactPageStyles.contactCard}
            >
              <div className={contactPageStyles.contactIconContainer}>
                <svg
                  className={contactPageStyles.contactIcon}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className={contactPageStyles.contactLabel}>Email</p>
                <p className={`${contactPageStyles.contactValue} break-all text-sm`}>
                  abhishekkachhap9471@gmail.com
                </p>
              </div>
            </a>

            <a
              href="https://x.com/Kachhap307"
              target="_blank"
              rel="noopener noreferrer"
              className={contactPageStyles.contactCard}
            >
              <div className={contactPageStyles.contactIconContainer}>
                <svg
                  className={contactPageStyles.contactIcon}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className={contactPageStyles.contactLabel}>X (Twitter)</p>
                <p className={contactPageStyles.contactValue}>@Kachhap307</p>
              </div>
            </a>
            </div>

            <form 
             onSubmit={handleSubmit}
             className={contactPageStyles.formContainer}
            >
              <div className={contactPageStyles.formGrid}>
                   {/* Name Field */}
              <div className={contactPageStyles.formFieldContainer}>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  className={contactPageStyles.formInput}
                  placeholder="John Doe"
                  required
                />
                <label htmlFor="name" className={getLabelClass("name")}>
                  Name
                </label>
              </div>

              {/* Email Field */}
              <div className={contactPageStyles.formFieldContainer}>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  className={contactPageStyles.formInput}
                  placeholder="john@example.com"
                  required
                />
                <label htmlFor="email" className={getLabelClass("email")}>
                  Email
                </label>
              </div>
            </div>

            {/* Subject Field */}
            <div className={contactPageStyles.formFieldContainer}>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                onFocus={() => setFocused("subject")}
                onBlur={() => setFocused(null)}
                className={contactPageStyles.formInput}
                placeholder="Project Collaboration"
                required
              />
              <label htmlFor="subject" className={getLabelClass("subject")}>
                Subject
              </label>
            </div>

            {/* Message Field */}
            <div className={contactPageStyles.formFieldContainer}>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                rows={6}
                className={contactPageStyles.formTextarea}
                placeholder="Tell me about your project..."
                required
              />
              <label htmlFor="message" className={getLabelClass("message")}>
                Message
              </label>
            </div>
             <div className={contactPageStyles.submitButtonContainer}>
              <button
                type="submit"
                className={contactPageStyles.submitButton}
                disabled={sending}
                aria-label={sending ? "Sending..." : "Send Message"}
              >
                <span className={contactPageStyles.submitButtonText}>
                {sending ? "Sending..." : "Send Message"}
                  <svg
                    className={contactPageStyles.submitButtonIcon}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                    />
                  </svg>
                </span>
              </button>
             </div>

            </form>

          </WavyBackground>

        </div>

        <p className={contactPageStyles.alternativeText}>
          Prefer to reach out directly?{' '}
          <a href="mailto:abhishekkachhap9471@gmail.com" className={contactPageStyles.alternativeLink}>
            abhishekkachhap9471@gmail.com
          </a>
        </p>

      </div>
    </div>
  )
}

export default ContactPage;