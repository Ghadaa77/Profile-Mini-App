import { useEffect } from "react";

const MoreInfo = () => {
  const notionUrl = "https://holly-taleggio-4f8.notion.site/Q-A-about-Northwai-29bbd411420580a7adafd621222f853e";

  useEffect(() => {
    window.location.href = notionUrl;
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <p className="text-lg text-foreground mb-4">Redirecting to Q&A page...</p>
        <a 
          href={notionUrl} 
          className="text-primary hover:text-primary/80 underline"
        >
          If you are not redirected, click here
        </a>
      </div>
    </div>
  );
};

export default MoreInfo;
