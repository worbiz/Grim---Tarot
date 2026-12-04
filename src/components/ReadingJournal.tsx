import React, { useState, useEffect } from 'react';
import { TarotReading } from '../types/tarot';
import { getSavedReadings, deleteSavedReading } from '../utils/synthesisEngine';
import { analyzeElementalDignities } from '../utils/elementalDignities';
import { ThothCardView } from './ThothCardView';
import { History, Trash2, Calendar, Search, ChevronDown, ChevronUp, Sparkles, FileDown, AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { exportTarotReadingToPDF } from '../utils/pdfExport';

export const ReadingJournal: React.FC = () => {
  const [readings, setReadings] = useState<TarotReading[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const { t, language, getCardName, getSpreadName, getElementName, getPositionTitle } = useLanguage();

  useEffect(() => {
    setReadings(getSavedReadings());
  }, []);

  useEffect(() => {
    if (!pendingDeleteId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPendingDeleteId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingDeleteId]);

  const handleRequestDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPendingDeleteId(id);
  };

  const handleConfirmDelete = () => {
    if (!pendingDeleteId) return;
    const updated = deleteSavedReading(pendingDeleteId);
    setReadings(updated);
    if (expandedId === pendingDeleteId) {
      setExpandedId(null);
    }
    setPendingDeleteId(null);
  };

  const filteredReadings = readings.filter(r => {
    const qMatch = r.question ? r.question.toLowerCase().includes(searchQuery.toLowerCase()) : false;
    const sMatch =
      r.spreadName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getSpreadName(r.spreadId, r.spreadName).toLowerCase().includes(searchQuery.toLowerCase());
    const cardMatch = r.drawnCards.some(
      d =>
        getCardName(d.card).toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.card.nameGerman.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (d.card.thothTitle && d.card.thothTitle.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    const notesMatch = r.notes ? r.notes.toLowerCase().includes(searchQuery.toLowerCase()) : false;

    return searchQuery === '' || qMatch || sMatch || cardMatch || notesMatch;
  });

  const pendingReading = pendingDeleteId ? readings.find(r => r.id === pendingDeleteId) : null;

  return (
    <div className="space-y-6 pb-28 px-4">
      {/* Header */}
      <div className="text-center pt-2 space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#121214] border border-[#c5a059]/30 text-[#c5a059] text-[10px] font-mono uppercase tracking-widest">
          <History className="w-3.5 h-3.5" /> {t('journalBadge', 'Offline-Speicher')}
        </div>
        <h2 className="text-2xl font-serif font-bold text-[#f4f4f5] pt-1">
          {t('journalTitle', 'Dein Tarot Tagebuch')}
        </h2>
        <p className="text-xs text-[#a1a1aa] max-w-sm mx-auto leading-relaxed">
          {t('journalSubtitle', 'Alle von dir gespeicherten Legungen und Notizen bleiben lokal auf deinem Gerät erhalten.')}
        </p>
      </div>

      {/* Search Input */}
      {readings.length > 0 && (
        <div className="relative">
          <Search className="w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={t('journalSearchPlaceholder', 'Tagebuch durchsuchen (Frage, Karte, Datum, Notiz)...')}
            className="w-full pl-10 pr-4 py-2.5 rounded bg-[#121214] border border-[#27272a] text-xs text-[#f4f4f5] placeholder-[#71717a] focus:outline-none focus:border-[#c5a059]"
          />
        </div>
      )}

      {/* Saved Readings List */}
      <div className="space-y-3">
        {filteredReadings.map(reading => {
          const isExpanded = expandedId === reading.id;
          const localeCode = language === 'en' ? 'en-US' : language === 'de' ? 'de-DE' : language;
          const formattedDate = new Date(reading.timestamp).toLocaleDateString(localeCode, {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          });

          const spreadDisplayName = getSpreadName(reading.spreadId, reading.spreadName);
          const dominantElementDisplay = getElementName(reading.overallSynthesis.dominantElement);

          return (
            <div
              key={reading.id}
              onClick={() => setExpandedId(isExpanded ? null : reading.id)}
              className="rounded-lg border border-[#27272a] bg-[#121214] overflow-hidden cursor-pointer transition hover:border-[#c5a059]/40"
            >
              {/* Summary Bar */}
              <div className="p-4 flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-serif font-bold text-[#f4f4f5]">{spreadDisplayName}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0a0a0b] text-[#c5a059] border border-[#c5a059]/30 tabular-nums">
                      {reading.drawnCards.length} {t('cardsCountLabel', 'Karten')}
                    </span>
                  </div>

                  {reading.question && (
                    <p className="text-xs text-[#c5a059] italic">"{reading.question}"</p>
                  )}

                  <div className="flex items-center gap-3 text-[10px] text-[#71717a] font-mono pt-1 tabular-nums">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#71717a]" /> {formattedDate}
                    </span>
                    <span>{t('dominantElementTitle', 'Dominanz')}: {dominantElementDisplay}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={e => handleRequestDelete(reading.id, e)}
                    aria-label={t('deleteBtn', 'Löschen')}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#71717a] hover:text-[#ff7b72] hover:bg-[#1a1a1c] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]"
                    title={t('deleteBtn', 'Löschen')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="text-[#71717a] p-1">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="p-4 border-t border-[#27272a] bg-[#0a0a0b] space-y-4 text-xs">
                  {/* Drawn Cards Preview */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#71717a] block mb-2">
                      {t('cardsInSpread', 'Gezogene Karten')}:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {reading.drawnCards.map((d, i) => {
                        const posTitle = getPositionTitle(reading.spreadId, d.positionIndex, d.positionTitle);
                        return (
                          <div key={i} className="flex-shrink-0 text-center">
                            <ThothCardView
                              card={d.card}
                              size="sm"
                              isFlipped={true}
                              isReversed={!!d.isReversed}
                              showDetailsOnTap={true}
                            />
                            <div className="mt-1 flex items-center justify-center gap-0.5">
                              {d.isReversed && <span className="text-[#e69d45] text-[9px] font-mono">↷</span>}
                              <span className="text-[9px] font-mono text-[#c5a059] block truncate max-w-[80px]">
                                {posTitle}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="p-3 rounded bg-[#121214] border border-[#27272a] text-[#d4d4d8] leading-relaxed whitespace-pre-line">
                    <span className="font-bold text-[#c5a059] block text-[10px] uppercase font-mono tracking-wider mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#c5a059]" /> {t('synthesisTitle', 'Orakel Synthese')}:
                    </span>
                    {reading.overallSynthesis.summary}
                  </div>

                  {/* Notes if any */}
                  {reading.notes && (
                    <div className="p-3 rounded bg-[#1a1a1c] border border-[#c5a059]/30 text-[#f4f4f5]">
                      <span className="font-bold text-[#c5a059] block text-[10px] uppercase font-mono tracking-wider mb-1">
                        {t('notesLabel', 'Deine persönlichen Notizen')}:
                      </span>
                      <p className="italic">{reading.notes}</p>
                    </div>
                  )}

                  {/* Export PDF Button */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const dignities = analyzeElementalDignities(reading.drawnCards, reading.spreadId);
                        exportTarotReadingToPDF({
                          spreadName: spreadDisplayName,
                          question: reading.question,
                          timestamp: reading.timestamp,
                          drawnCards: reading.drawnCards,
                          summaryText: reading.overallSynthesis.summary,
                          userNotes: reading.notes,
                          dominantElement: reading.overallSynthesis.dominantElement,
                          harmonyScore: dignities.harmonyScore
                        });
                      }}
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-lg bg-[#18181b] border border-[#c5a059]/40 text-[#c5a059] hover:bg-[#27272a] hover:border-[#c5a059] font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]"
                    >
                      <FileDown className="w-4 h-4 text-[#c5a059]" />
                      <span>{t('exportPdfBtn', 'Als PDF Exportieren')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredReadings.length === 0 && (
          <div className="p-8 text-center text-[#71717a] text-xs bg-[#121214] rounded-lg border border-[#27272a]">
            {readings.length === 0
              ? t('noReadingsDesc', 'Noch keine Legungen gespeichert. Starte eine Legung und speichere sie!')
              : t('noCardsFound', 'Keine Legung gefunden, die deinem Suchbegriff entspricht.')}
          </div>
        )}
      </div>

      {/* In-App Confirmation Modal (Replaces native window.confirm) */}
      {pendingDeleteId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-reading-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setPendingDeleteId(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#c5a059]/40 bg-[#121214] p-5 space-y-4 shadow-2xl text-left"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#2a1215] border border-[#ff7b72]/40 text-[#ff7b72]">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h3 id="delete-reading-dialog-title" className="font-serif font-bold text-base text-[#f4f4f5]">
                    {t('deleteReadingTitle', 'Legung löschen')}
                  </h3>
                  {pendingReading && (
                    <p className="text-[11px] font-mono text-[#a1a1aa] truncate max-w-[210px]">
                      {getSpreadName(pendingReading.spreadId, pendingReading.spreadName)}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeleteId(null)}
                aria-label={t('closeModal', 'Schließen')}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#71717a] hover:text-[#f4f4f5] hover:bg-[#1a1a1c] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#d4d4d8] leading-relaxed">
              {t('deleteReadingConfirm', 'Möchtest du diese Legung wirklich unwiderruflich aus deinem Tagebuch löschen?')}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeleteId(null)}
                className="flex-1 min-h-[44px] py-2 px-4 rounded-lg bg-[#18181b] border border-[#27272a] text-[#d4d4d8] hover:bg-[#27272a] text-xs font-medium transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]"
              >
                {t('cancelBtn', 'Abbrechen')}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 min-h-[44px] py-2 px-4 rounded-lg bg-[#ff7b72] text-[#0a0a0b] hover:bg-[#ff948d] text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7b72]"
              >
                {t('deleteBtn', 'Löschen')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
