import { useLanguage } from '../../context/LanguageContext';
import type { Lang } from '../../i18n/translations';
import './languagePickerStyle.scss';

const LanguagePicker = () => {
  const { setLang } = useLanguage();

  const choose = (lang: Lang) => {
    setLang(lang);
  };

  return (
    <main className="language-picker">
      <div className="language-picker-card">
        <p className="language-picker-eyebrow">Fit</p>
        <h1 className="language-picker-title">Choose your language</h1>
        <p className="language-picker-title language-picker-title-he">בחרו שפה</p>
        <p className="language-picker-subtitle">
          Your choice will be saved on this device.
          <span className="language-picker-subtitle-he">הבחירה תישמר במכשיר הזה.</span>
        </p>
        <div className="language-picker-actions">
          <button type="button" className="language-picker-btn" onClick={() => choose('en')}>
            <span className="language-picker-btn-label">English</span>
          </button>
          <button
            type="button"
            className="language-picker-btn language-picker-btn-he"
            onClick={() => choose('he')}
            dir="rtl"
          >
            <span className="language-picker-btn-label">עברית</span>
          </button>
        </div>
      </div>
    </main>
  );
};

export default LanguagePicker;
