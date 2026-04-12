'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  Loader2,
  Download,
  Plus,
  Trash2,
  Copy,
  CheckCircle
} from 'lucide-react';
import { DraftRecord } from '@/types';

type DraftType = 'NDA' | 'RENTAL_AGREEMENT' | 'CONTRACT' | 'EMPLOYMENT_CONTRACT' | 'SERVICE_AGREEMENT';

export default function DocumentDrafter() {
  const [drafts, setDrafts] = useState<DraftRecord[]>([]);
  const [generating, setGenerating] = useState(false);
  const [selectedDraft, setSelectedDraft] = useState<DraftRecord | null>(null);
  const [copied, setCopied] = useState(false);

  // Form state
  const [draftType, setDraftType] = useState<DraftType>('NDA');
  const [parties, setParties] = useState([{ name: '', role: '' }]);
  const [jurisdiction, setJurisdiction] = useState('United States');
  const [duration, setDuration] = useState('');
  const [customTerms, setCustomTerms] = useState('');
  const [scope, setScope] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [rentAmount, setRentAmount] = useState('');

  useEffect(() => {
    fetch('/api/drafts').then(r => r.json()).then(d => { if (d.drafts) setDrafts(d.drafts); }).catch(() => {});
  }, []);

  const generateDraft = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/drafts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: draftType,
          parties: parties.filter(p => p.name),
          jurisdiction,
          duration,
          customTerms,
          scope,
          paymentTerms,
          propertyAddress,
          rentAmount,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setDrafts(prev => [data.draft, ...prev]);
        setSelectedDraft(data.draft);
      }
    } catch (err) {
      console.error('Draft generation failed:', err);
    }
    setGenerating(false);
  };

  const viewDraft = async (id: string) => {
    try {
      const res = await fetch(`/api/drafts/${id}`);
      const data = await res.json();
      if (data.draft) setSelectedDraft(data.draft);
    } catch (err) {
      console.error('Failed to fetch draft:', err);
    }
  };

  const deleteDraft = async (id: string) => {
    try {
      await fetch(`/api/drafts/${id}`, { method: 'DELETE' });
      setDrafts(prev => prev.filter(d => d.id !== id));
      if (selectedDraft?.id === id) setSelectedDraft(null);
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const copyContent = () => {
    if (selectedDraft?.content) {
      navigator.clipboard.writeText(selectedDraft.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const addParty = () => setParties(prev => [...prev, { name: '', role: '' }]);
  const removeParty = (idx: number) => setParties(prev => prev.filter((_, i) => i !== idx));
  const updateParty = (idx: number, field: string, value: string) => {
    setParties(prev => prev.map((p, i) => i === idx ? { ...p, [field]: value } : p));
  };

  const roleDefaults: Record<DraftType, string[]> = {
    NDA: ['disclosing_party', 'receiving_party'],
    RENTAL_AGREEMENT: ['landlord', 'tenant'],
    CONTRACT: ['party_a', 'party_b'],
    EMPLOYMENT_CONTRACT: ['employer', 'employee'],
    SERVICE_AGREEMENT: ['provider', 'client'],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Document Drafting
        </h1>
        <p className="text-sm text-gray-400">AI-powered legal document generation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Draft Configuration */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Draft Configuration</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <div>
                <label className="text-xs font-medium mb-1 block">Document Type</label>
                <select
                  value={draftType}
                  onChange={(e) => {
                    const type = e.target.value as DraftType;
                    setDraftType(type);
                    setParties(roleDefaults[type].map(r => ({ name: '', role: r })));
                  }}
                  className="w-full p-2 border border-gray-700 rounded-lg text-sm bg-gray-800"
                >
                  <option value="NDA">Non-Disclosure Agreement</option>
                  <option value="RENTAL_AGREEMENT">Rental Agreement</option>
                  <option value="CONTRACT">General Contract</option>
                  <option value="EMPLOYMENT_CONTRACT">Employment Contract</option>
                  <option value="SERVICE_AGREEMENT">Service Agreement</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium mb-1 block">Parties</label>
                {parties.map((party, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <Input
                      placeholder="Name"
                      value={party.name}
                      onChange={(e) => updateParty(idx, 'name', e.target.value)}
                      className="text-sm"
                    />
                    <Input
                      placeholder="Role"
                      value={party.role}
                      onChange={(e) => updateParty(idx, 'role', e.target.value)}
                      className="text-sm w-32"
                    />
                    {parties.length > 1 && (
                      <Button size="sm" variant="ghost" onClick={() => removeParty(idx)}>
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button size="sm" variant="outline" onClick={addParty} className="w-full">
                  <Plus className="w-3 h-3 mr-1" /> Add Party
                </Button>
              </div>

              <div>
                <label className="text-xs font-medium mb-1 block">Jurisdiction</label>
                <Input value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)} className="text-sm" />
              </div>

              <div>
                <label className="text-xs font-medium mb-1 block">Duration</label>
                <Input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g., 2 years" className="text-sm" />
              </div>

              {(draftType === 'CONTRACT' || draftType === 'SERVICE_AGREEMENT' || draftType === 'EMPLOYMENT_CONTRACT') && (
                <>
                  <div>
                    <label className="text-xs font-medium mb-1 block">Scope / Position</label>
                    <Input value={scope} onChange={(e) => setScope(e.target.value)} className="text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1 block">Payment Terms</label>
                    <Input value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} className="text-sm" />
                  </div>
                </>
              )}

              {draftType === 'RENTAL_AGREEMENT' && (
                <>
                  <div>
                    <label className="text-xs font-medium mb-1 block">Property Address</label>
                    <Input value={propertyAddress} onChange={(e) => setPropertyAddress(e.target.value)} className="text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1 block">Monthly Rent</label>
                    <Input value={rentAmount} onChange={(e) => setRentAmount(e.target.value)} className="text-sm" />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-medium mb-1 block">Additional Terms</label>
                <textarea
                  value={customTerms}
                  onChange={(e) => setCustomTerms(e.target.value)}
                  className="w-full p-2 border border-gray-700 rounded-lg text-sm bg-gray-800 h-20 resize-none"
                  placeholder="Any specific terms or requirements..."
                />
              </div>

              <Button className="w-full" onClick={generateDraft} disabled={generating || !parties.some(p => p.name)}>
                {generating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileText className="w-4 h-4 mr-2" />}
                Generate Draft
              </Button>
            </CardContent>
          </Card>

          {/* Previous Drafts */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Previous Drafts ({drafts.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-2 max-h-[300px] overflow-y-auto">
              {drafts.map((draft) => (
                <div
                  key={draft.id}
                  className={`p-2 rounded-lg mb-1 cursor-pointer transition-colors ${
                    selectedDraft?.id === draft.id ? 'bg-blue-500/20' : 'hover:bg-gray-800/50'
                  }`}
                  onClick={() => viewDraft(draft.id)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs truncate">{draft.title}</span>
                    <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); deleteDraft(draft.id); }}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="flex gap-1 mt-1">
                    <Badge variant="outline" className="text-[10px]">{draft.templateType}</Badge>
                    <span className="text-[10px] text-gray-500">v{draft.version}</span>
                  </div>
                </div>
              ))}
              {drafts.length === 0 && <p className="text-xs text-gray-500 text-center py-4">No drafts yet</p>}
            </CardContent>
          </Card>
        </div>

        {/* Draft Preview */}
        <div className="lg:col-span-2">
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 h-full">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">{selectedDraft ? selectedDraft.title : 'Document Preview'}</CardTitle>
                {selectedDraft && (
                  <Button size="sm" variant="outline" onClick={copyContent}>
                    {copied ? <CheckCircle className="w-3 h-3 mr-1 text-green-400" /> : <Copy className="w-3 h-3 mr-1" />}
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-4">
              {selectedDraft?.content ? (
                <div className="prose prose-sm prose-invert max-w-none max-h-[600px] overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans leading-relaxed">
                    {selectedDraft.content}
                  </pre>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                  <FileText className="w-12 h-12 mb-4" />
                  <p>Configure and generate a document to preview it here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
