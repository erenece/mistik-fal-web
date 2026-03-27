import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';

// --- SUPABASE BAĞLANTISI ---
const SUPABASE_URL = 'https://twhjnwochldwgrxbojcn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR3aGpud29jaGxkd2dyeGJvamNuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MTIyOTgsImV4cCI6MjA5MDE4ODI5OH0.Yki2zBo88MoWqeUGKcjsqmE63lF9YQ8o3NAQZtpm5uc';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- TEMA RENKLERİ ---
const COLORS = {
  deepPurple: '#1A0533',
  midPurple: '#2D0A5C',
  gold: '#D4AF37',
  goldLight: '#F0D060',
  glass: 'rgba(123, 47, 190, 0.15)',
  textSecondary: '#C9A0DC',
  cream: '#FDF6E3',
};

function App() {
  const [step, setStep] = useState('home'); // home | input | result | journal
  const [reading, setReading] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mood, setMood] = useState('');

  // Geçmişi çek
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    const { data } = await supabase.from('readings').select('*').order('created_at', { ascending: false });
    if (data) setHistory(data);
  };

  const getFortune = async (type) => {
    setLoading(true);
    setStep('loading');
    
    // Test amaçlı simülasyon (Gerçek AI servisine bağlayabiliriz)
    const mockReading = "Ece, fincanındaki semboller çok güçlü bir değişimden bahsediyor. Full-stack yolculuğunda attığın adımlar meyvesini verecek...";
    
    const { data, error } = await supabase.from('readings').insert([
      { content: mockReading, type: type, mood: mood || 'peaceful' }
    ]).select();

    if (!error) {
      setReading(data[0]);
      setStep('result');
      fetchHistory();
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      backgroundColor: COLORS.deepPurple, 
      color: COLORS.cream, 
      minHeight: '100vh', 
      fontFamily: 'serif',
      backgroundImage: 'radial-gradient(circle at center, #2D0A5C 0%, #1A0533 100%)',
      padding: '20px'
    }}>
      {/* Yıldız Efekti (CSS ile Basit Hali) */}
      <div className="stars" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.5 }}></div>

      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        
        {/* ANA SAYFA */}
        {step === 'home' && (
          <div style={{ paddingTop: '50px' }}>
            <h1 style={{ color: COLORS.gold, fontSize: '3rem', marginBottom: '10px' }}>🔮 Mistik Günlük</h1>
            <p style={{ fontStyle: 'italic', color: COLORS.textSecondary }}>Kaderine açılan kapı seni bekliyor, Ece.</p>
            
            <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
              <button onClick={() => setStep('input')} style={buttonStyle}>☕ Kahve Falı</button>
              <button onClick={() => setStep('input')} style={buttonStyle}>🃏 Tarot Bak</button>
            </div>

            <button onClick={() => setStep('journal')} style={{ ...buttonStyle, marginTop: '20px', background: 'transparent', border: '1px solid' + COLORS.gold }}>📜 Geçmiş Kayıtlar</button>
          </div>
        )}

        {/* INPUT EKRANI */}
        {step === 'input' && (
          <div style={{ paddingTop: '50px' }}>
            <h2 style={{ color: COLORS.gold }}>Ruh Halini Seç</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', margin: '20px 0' }}>
              {['🌙 Huzurlu', '⚡ Enerjik', '🌊 Duygusal', '🔥 Tutkulu', '✨ Umutlu', '🌫️ Belirsiz'].map(m => (
                <button key={m} onClick={() => setMood(m)} style={{ 
                  padding: '10px', 
                  borderRadius: '10px', 
                  border: mood === m ? '2px solid' + COLORS.gold : '1px solid #444',
                  background: COLORS.glass,
                  color: 'white'
                }}>{m}</button>
              ))}
            </div>
            <button onClick={() => getFortune('coffee')} style={goldButtonStyle}>Falı Aç ✦</button>
          </div>
        )}

        {/* YÜKLENİYOR */}
        {step === 'loading' && (
          <div style={{ paddingTop: '100px' }}>
            <div style={{ fontSize: '50px', animation: 'spin 2s linear infinite' }}>🔮</div>
            <p>Yıldızlar okunuyor...</p>
          </div>
        )}

        {/* SONUÇ EKRANI */}
        {step === 'result' && reading && (
          <div style={{ paddingTop: '50px' }}>
            <div style={glassCardStyle}>
              <h3 style={{ color: COLORS.gold }}>Yorumun</h3>
              <p style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>{reading.content}</p>
            </div>
            <button onClick={() => setStep('home')} style={{ ...goldButtonStyle, marginTop: '20px' }}>Geri Dön</button>
          </div>
        )}

        {/* GÜNLÜK (GEÇMİŞ) */}
        {step === 'journal' && (
          <div style={{ paddingTop: '50px' }}>
            <h2 style={{ color: COLORS.gold }}>📜 Mistik Günlük</h2>
            {history.map(item => (
              <div key={item.id} style={{ ...glassCardStyle, marginBottom: '15px', textAlign: 'left' }}>
                <small>{new Date(item.created_at).toLocaleDateString()}</small>
                <p>{item.content}</p>
              </div>
            ))}
            <button onClick={() => setStep('home')} style={goldButtonStyle}>Ana Sayfa</button>
          </div>
        )}

      </div>
    </div>
  );
}

// --- STİLLER ---
const buttonStyle = {
  flex: 1, padding: '20px', borderRadius: '15px', background: COLORS.glass,
  border: '1px solid rgba(212,175,55,0.3)', color: COLORS.gold, cursor: 'pointer',
  fontSize: '1.1rem', fontWeight: 'bold'
};

const goldButtonStyle = {
  width: '100%', padding: '15px', borderRadius: '30px', background: COLORS.gold,
  color: COLORS.deepPurple, border: 'none', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer'
};

const glassCardStyle = {
  background: COLORS.glass, padding: '20px', borderRadius: '20px', border: '1px solid rgba(212,175,55,0.3)',
  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
};

export default App;