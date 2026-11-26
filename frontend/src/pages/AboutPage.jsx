import React, { useState } from 'react';
import {
  Smartphone,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  Heart,
  ShieldCheck,
  Mail,
  User,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import queryService from '../services/queryService';

const APP_VERSION = '0.1.0';
const APK_FILENAME = `aaghosh-android-v${APP_VERSION}.apk`;
const DEFAULT_APK_URL =
  import.meta.env.VITE_APK_DOWNLOAD_URL || `/downloads/${APK_FILENAME}`;

export const AboutPage = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submitSuccess) setSubmitSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError(
        isUrdu
          ? 'براہ کرم اپنا نام، ای میل اور پیغام درج کریں۔'
          : 'Please fill in your name, email, and message.'
      );
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      await queryService.submitQuery({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Failed to submit query:', err);
      const detail = err?.response?.data?.detail;
      setError(
        typeof detail === 'string'
          ? detail
          : isUrdu
          ? 'پیغام بھیجنے میں مسئلہ پیش آیا۔ براہ کرم دوبارہ کوشش کریں۔'
          : 'Could not send your message. Please check your details and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-2 sm:py-6 max-w-4xl mx-auto space-y-6 sm:space-y-8">
      {/* Hero / About Card */}
      <section className="bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-800 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold border border-white/20">
            <Heart className="w-3.5 h-3.5 text-amber-300" />
            <span>{isUrdu ? 'آغوش کے بارے میں' : 'About Aaghosh'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isUrdu
              ? 'پرسکون اور تحقیق پر مبنی پرورشِ اولاد کا ساتھی'
              : 'Calm, Evidence-Informed Parenting Companion'}
          </h1>
          <p className="text-emerald-100/95 text-sm sm:text-base leading-relaxed max-w-2xl">
            {isUrdu
              ? 'آغوش والدین کو روزمرہ کے جذباتی لمحات، بچوں کے رویوں کو سمجھنے، اور عملی تربیتی مشقوں کے ذریعے بہتر رہنمائی فراہم کرتا ہے۔'
              : 'Aaghosh empowers parents through the Assess → Track → Guide → Adapt framework with personalized AI coaching, daily behavioral check-ins, analytics, and interactive practice simulations.'}
          </p>
        </div>
      </section>

      {/* Download Android APK Section */}
      <section className="bg-white border border-emerald-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {isUrdu ? 'اینڈرائیڈ ایپ ڈاؤن لوڈ کریں' : 'Download Android Mobile App'}
                </h2>
                <span className="text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  v{APP_VERSION} (.apk)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {isUrdu
                  ? 'اپنے اینڈرائیڈ فون پر آغوش کی آفیشل APK انسٹال کریں اور کسی بھی وقت رہنمائی حاصل کریں۔'
                  : 'Install the official Aaghosh Android APK on your phone for a dedicated mobile experience with bottom-tab navigation and full offline-ready shell.'}
              </p>
            </div>
          </div>

          <a
            href={DEFAULT_APK_URL}
            download={APK_FILENAME}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-md shadow-emerald-600/20 transition shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{isUrdu ? 'APK ڈاؤن لوڈ کریں' : 'Download APK'}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
              {isUrdu ? 'ورژن' : 'Release Version'}
            </span>
            <span className="font-bold text-slate-800 mt-0.5 block">v{APP_VERSION} (Android)</span>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
              {isUrdu ? 'فائل کا نام' : 'Package File'}
            </span>
            <span className="font-mono font-semibold text-slate-800 mt-0.5 block truncate">
              {APK_FILENAME}
            </span>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
                {isUrdu ? 'بلڈ سورس' : 'Cloud Build'}
              </span>
              <span className="font-semibold text-emerald-700 mt-0.5 block">
                GitHub Actions CI
              </span>
            </div>
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          </div>
        </div>
      </section>

      {/* Contact / Queries Section */}
      <section className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full mb-2 border border-brand-200/60">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'سوالات اور رائے' : 'Queries & Support'}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {isUrdu ? 'ہم سے رابطہ کریں یا سوال پوچھیں' : 'Have a Question or Feedback?'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isUrdu
              ? 'اپنا نام، ای میل اور پیغام لکھیں۔ ہماری پروڈکٹ ٹیم آپ کے پیغام کا جائزہ لے گی۔'
              : 'Send us your name, email, and message below. Our product team reviews every query directly in the admin dashboard.'}
          </p>
        </div>

        {submitSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-3 text-emerald-800 text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              {isUrdu
                ? 'شکریہ! آپ کا پیغام کامیابی سے موصول ہو گیا ہے۔'
                : 'Thank you! Your message has been sent to our team.'}
            </span>
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3 text-red-700 text-sm">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="query-name"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                {isUrdu ? 'نام' : 'Your Name'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="query-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={isUrdu ? 'اپنا نام درج کریں' : 'e.g. Ayesha Khan'}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="query-email"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                {isUrdu ? 'ای میل' : 'Email Address'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="query-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="query-message"
              className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
            >
              {isUrdu ? 'پیغام' : 'Message'}
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3.5 pointer-events-none text-slate-400">
                <MessageSquare className="w-4 h-4" />
              </div>
              <textarea
                id="query-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder={
                  isUrdu
                    ? 'اپنا سوال، تجویز یا مسئلہ یہاں لکھیں...'
                    : 'Write your question, suggestion, or feedback here...'
                }
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition resize-y"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-3 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white font-semibold text-sm rounded-xl shadow-md shadow-brand-600/20 transition flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>{isUrdu ? 'بھیجا جا رہا ہے...' : 'Sending...'}</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{isUrdu ? 'پیغام بھیجیں' : 'Send Message'}</span>
              </>
            )}
          </button>
        </form>
      </section>
    </div>
  );
};

export default AboutPage;
