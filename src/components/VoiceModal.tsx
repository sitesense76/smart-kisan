import { useEffect, useState } from 'react';
import { I18N, type GuideTab, type Language, type ScreenId } from '../data/smartKisanData';

interface VoiceModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onNavigate: (screen: ScreenId, options?: { guideTab?: GuideTab; scrollToTips?: boolean }) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

const SAMPLE_COMMANDS: Array<{
  id: string;
  text: Record<Language, string>;
  action: { screen: ScreenId; guideTab?: GuideTab; scrollToTips?: boolean };
  reply: Record<Language, string>;
}> = [
  {
    id: 'kanda',
    text: {
      en: 'Aaj Lasalgaon kanda bhav kay aahe?',
      hi: 'आज लासलगांव प्याज का भाव क्या है?',
      mr: 'आज लासलगाव कांदा भाव काय आहे?',
    },
    action: { screen: 'mandi' },
    reply: {
      en: 'Lasalgaon APMC Red Onion avg is ₹2,450/qtl (sample). Opening Mandi Finder…',
      hi: 'लासलगांव मंडी में प्याज का औसत भाव ₹2,450/क्विंटल (नमूना)। मंडी खोजक खुल रहा है…',
      mr: 'लासलगाव बाजार समितीत कांद्याचा सरासरी भाव ₹२,४५०/क्विंटल (नमुना). बाजारभाव पान उघडत आहे…',
    },
  },
  {
    id: 'pmkisan',
    text: {
      en: 'Check PM-KISAN status',
      hi: 'पीएम-किसान योजना की जानकारी दें',
      mr: 'पीएम-किसान योजनेची माहिती सांगा',
    },
    action: { screen: 'guide', guideTab: 'schemes' },
    reply: {
      en: 'PM-KISAN gives ₹6,000/yr in 3 installments. Opening Govt Schemes…',
      hi: 'पीएम-किसान में सालाना ₹6,000 मिलते हैं। सरकारी योजनाएं खुल रही हैं…',
      mr: 'पीएम-किसान अंतर्गत वार्षिक ₹६,००० मिळतात. शासकीय योजना उघडत आहे…',
    },
  },
  {
    id: 'blight',
    text: {
      en: 'Scan leaf for crop disease',
      hi: 'फसल रोग की जांच करें',
      mr: 'पिक रोगाची तपासणी करा',
    },
    action: { screen: 'doctor' },
    reply: {
      en: 'Opening AI Crop Doctor so you can upload or take a leaf photo…',
      hi: 'एआई फसल डॉक्टर खुल रहा है ताकि आप पत्ती की फोटो जांच सकें…',
      mr: 'एआय पिक डॉक्टर उघडत आहे जेणेकरून तुम्ही पानाचा फोटो तपासू शकाल…',
    },
  },
];

export function VoiceModal({ open, lang, onClose, onNavigate }: VoiceModalProps) {
  const t = I18N[lang];
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    if (!open) {
      setListening(false);
      setTranscript('');
      setStatusMessage('');
    }
  }, [open]);

  if (!open) return null;

  const triggerCommand = (cmd: (typeof SAMPLE_COMMANDS)[number]) => {
    setTranscript(cmd.text[lang]);
    setStatusMessage(cmd.reply[lang]);
    window.setTimeout(() => {
      onNavigate(cmd.action.screen, { guideTab: cmd.action.guideTab, scrollToTips: cmd.action.scrollToTips });
      onClose();
    }, 650);
  };

  const handleMicToggle = () => {
    if (listening) {
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setStatusMessage(
        lang === 'mr'
          ? 'मायक्रोफोन उपलब्ध नाही — कृपया खालील पर्याय निवडा.'
          : lang === 'hi'
          ? 'माइक्रोफोन उपलब्ध नहीं है — कृपया नीचे दिया गया विकल्प चुनें।'
          : 'Voice recognition unavailable in this browser — tap a quick command below.'
      );
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      setListening(true);
      setStatusMessage(
        lang === 'mr' ? 'ऐकत आहे...' : lang === 'hi' ? 'सुन रहा है...' : 'Listening…'
      );

      recognition.onresult = (event) => {
        const text = event.results?.[0]?.[0]?.transcript ?? '';
        setTranscript(text);
        const lower = text.toLowerCase();
        if (lower.includes('mandi') || lower.includes('bhav') || lower.includes('onion') || lower.includes('kanda') || lower.includes('भाव') || lower.includes('कांदा')) {
          triggerCommand(SAMPLE_COMMANDS[0]);
        } else if (lower.includes('kisan') || lower.includes('scheme') || lower.includes('yojana') || lower.includes('योजना')) {
          triggerCommand(SAMPLE_COMMANDS[1]);
        } else if (lower.includes('disease') || lower.includes('leaf') || lower.includes('scan') || lower.includes('रोग') || lower.includes('करपा')) {
          triggerCommand(SAMPLE_COMMANDS[2]);
        } else {
          setStatusMessage(
            lang === 'mr'
              ? 'तुमचा प्रश्न समजला — खालीलपैकी योग्य विभाग निवडा.'
              : lang === 'hi'
              ? 'आपकी बात सुनी गई — नीचे से उपयुक्त विकल्प चुनें।'
              : 'Heard your request — tap one of the matching tools below.'
          );
        }
      };
      recognition.onerror = () => {
        setListening(false);
        setStatusMessage(
          lang === 'mr'
            ? 'आवाज स्पष्ट ऐकू आला नाही. खालील पर्याय निवडा.'
            : lang === 'hi'
            ? 'आवाज़ स्पष्ट नहीं मिली। नीचे से विकल्प चुनें।'
            : 'Could not capture audio. Tap a quick command below.'
        );
      };
      recognition.onend = () => {
        setListening(false);
      };
      recognition.start();
    } catch {
      setListening(false);
      setStatusMessage('Tap one of the quick voice commands below.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
      className="fixed inset-0 z-40 bg-light-inverse-surface/60 flex items-end md:items-center justify-center p-gutter-lg"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 id="voice-modal-title" className="font-headline text-headline-md text-light-on-surface">
            {t.voiceTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close voice assistant"
            className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg rounded-lg bg-sunlight text-on-sunlight border border-light-outline-variant flex flex-col items-center text-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleMicToggle}
            aria-label={listening ? 'Stop listening' : 'Start voice input'}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-state-change cursor-pointer ${
              listening
                ? 'bg-light-error text-light-on-error scale-105'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            }`}
          >
            <span className="material-symbols-outlined filled text-display-lg-mobile" aria-hidden="true">
              {listening ? 'graphic_eq' : 'mic'}
            </span>
          </button>
          <p className="font-title text-title-md">{t.voicePrompt}</p>
          <p className="font-body text-body-md text-on-sunlight/90">{t.voiceExamples}</p>
          {transcript && (
            <p className="font-label text-label-sm text-light-primary mt-gutter-xs">“{transcript}”</p>
          )}
          {statusMessage && (
            <p className="font-body text-body-md text-on-sunlight bg-light-surface-container-lowest/80 px-gutter-md py-gutter-xs rounded-md">
              {statusMessage}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-gutter-xs">
          {SAMPLE_COMMANDS.map((cmd) => (
            <button
              key={cmd.id}
              type="button"
              onClick={() => triggerCommand(cmd)}
              className="w-full text-left px-gutter-md py-gutter-md rounded-md bg-light-surface-container-low hover:bg-light-surface-container border border-light-outline-variant flex items-center justify-between gap-gutter-sm transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-body text-body-md text-light-on-surface">“{cmd.text[lang]}”</span>
              <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
