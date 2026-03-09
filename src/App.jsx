import React, { useState } from 'react';

// Icons
const MenuIcon = ({ onClick }) => (
  <span onClick={onClick} style={{ fontSize: '24px', cursor: 'pointer' }}>☰</span>
);
const BellIcon = () => <span style={{ fontSize: '24px' }}>🔔</span>;
const SearchIcon = () => <span style={{ fontSize: '20px', color: '#3f37c9' }}>🔍</span>;
const MapIcon = () => <span style={{ color: '#d9534f', marginRight: '4px' }}>📍</span>;
const StarIcon = () => <span style={{ color: '#f1c40f', marginRight: '4px' }}>☆</span>;

const categories = [
  { name: 'GED', color: '#ce6161' },
  { name: 'LCCI', color: '#989cea' },
  { name: 'IELTS', color: '#de64b7' },
  { name: 'ENGLISH', color: '#d1b666' },
  { name: 'JAPANESE', color: '#88ce88' },
  { name: 'KOREAN', color: '#13bce2' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  const handleCategoryClick = (catName) => {
    setSearchQuery(catName);
    setCurrentPage('courses');
  };

  return (
    <div style={styles.browserCenterWrapper}>
      <style>{`
        .scroll-container::-webkit-scrollbar { display: none; }
        .scroll-container { -ms-overflow-style: none; scrollbar-width: none; } 
        .clickable:active { opacity: 0.7; transform: scale(0.98); transition: 0.1s; }
      `}</style>

      <div style={styles.phoneContainer}>
        {currentPage !== 'success' && currentPage !== 'menu' && (
          <header style={styles.header}>
            <div style={styles.headerTop}>
              {currentPage === 'home' ? (
                <MenuIcon onClick={() => setCurrentPage('menu')} />
              ) : (
                <span 
                  onClick={() => {
                      if (currentPage === 'registration') {
                        setCurrentPage('confirm');
                      } else if (currentPage === 'confirm') {
                        setCurrentPage('detail');
                      } else if (currentPage === 'courses' && searchQuery !== '') {
                        // FIX: If coming from a Category click, go Home and reset search
                        setCurrentPage('home');
                        setSearchQuery('');
                      } else if (['courses', 'schools', 'history', 'about', 'contact', 'terms'].includes(currentPage)) {
                        setCurrentPage('menu');
                      } else {
                        setCurrentPage('home');
                      }
                  }} 
                  style={{ cursor: 'pointer', fontSize: '24px' }}
                >←</span>
              )}
              <h1 style={styles.title}>KBZPAY EDUCATION</h1>
              <BellIcon />
            </div>
          </header>
        )}

        <div className="scroll-container" style={styles.scrollContent}>
          {currentPage === 'home' && (
            <HomeView 
                onCardClick={() => setCurrentPage('detail')} 
                onCategoryClick={handleCategoryClick}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onSearchFocus={() => setCurrentPage('courses')}
            />
          )}
          {currentPage === 'detail' && (
            <DetailView onEnrollClick={() => setCurrentPage('confirm')} />
          )}
          {currentPage === 'confirm' && (
            <ConfirmEnrollView 
                onRegister={() => setCurrentPage('registration')} 
                onBack={() => setCurrentPage('detail')} 
            />
          )}
          {currentPage === 'registration' && (
            <RegistrationFormView 
                onConfirm={() => setCurrentPage('success')} 
                onBack={() => setCurrentPage('confirm')} 
            />
          )}
          {currentPage === 'success' && (
            <PaymentSuccessView onDone={() => setCurrentPage('home')} />
          )}
          {currentPage === 'menu' && (
            <MenuView 
                onBack={() => { setCurrentPage('home'); setSearchQuery(''); }} 
                onCourseClick={() => setCurrentPage('courses')}
                onSchoolClick={() => setCurrentPage('schools')}
                onHistoryClick={() => setCurrentPage('history')}
                onAboutClick={() => setCurrentPage('about')}
                onContactClick={() => setCurrentPage('contact')}
                onTermsClick={() => setCurrentPage('terms')}
            />
          )}
          {currentPage === 'courses' && (
            <CourseListView 
                onEnrollClick={() => setCurrentPage('confirm')} 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />
          )}
          {currentPage === 'schools' && (
            <SchoolListView onCardClick={() => setCurrentPage('detail')} />
          )}
          {currentPage === 'history' && (
            <HistoryView />
          )}
          {currentPage === 'about' && (
            <AboutUsView />
          )}
          {currentPage === 'contact' && (
            <ContactUsView />
          )}
          {currentPage === 'terms' && (
            <TermsOfServiceView />
          )}
        </div>
      </div>
    </div>
  );
}

// --- VIEWS ---

const HomeView = ({ onCardClick, onCategoryClick, searchQuery, setSearchQuery, onSearchFocus }) => (
  <>
    <div style={styles.searchSection}>
      <div style={styles.searchContainer}>
        <span style={styles.searchIconPos}><SearchIcon /></span>
        <input 
            type="text" 
            placeholder="Search for courses, school.." 
            style={styles.searchInput} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={onSearchFocus}
        />
      </div>
    </div>
    <div style={styles.section}>
      <h2 style={styles.sectionTitle}>Popular Categories</h2>
      <div style={styles.categoryGrid}>
        {categories.map((cat) => (
          <div 
            key={cat.name} 
            className="clickable"
            onClick={() => onCategoryClick(cat.name)}
            style={{ ...styles.categoryBox, backgroundColor: cat.color, cursor: 'pointer' }}
          >
            {cat.name}
          </div>
        ))}
      </div>
    </div>
    <div style={styles.section}>
      <h2 style={styles.sectionTitle}>Top Verified Centers</h2>
      {[1, 2, 3].map((i) => (
        <div key={i} className="clickable" onClick={onCardClick} style={styles.card}>
          <div style={styles.cardContent}>
            <img src="https://via.placeholder.com/100x80" alt="Center" style={styles.cardImage} />
            <div style={styles.cardText}>
              <h3 style={styles.centerName}>KMD Education Center</h3>
              <div style={styles.location}><MapIcon /> Yangon</div>
              <div style={styles.rating}><StarIcon /> 4.8 rating</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </>
);

const CourseListView = ({ onEnrollClick, searchQuery, setSearchQuery }) => {
  const allCourses = [
    { title: 'English 4 Skills (Online)', price: '345,000 MMK' },
    { title: 'English Advanced (Online)', price: '400,000 MMK' },
    { title: 'Japanese N5 (Level 1)', price: '150,000 MMK' },
    { title: 'IELTS Foundation', price: '500,000 MMK' },
    { title: 'GED Fast Track', price: '600,000 MMK' }
  ];

  const filteredCourses = allCourses.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <div style={styles.searchContainer}>
        <span style={styles.searchIconPos}><SearchIcon /></span>
        <input 
            type="text" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput} 
            placeholder="Search..."
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '15px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#000' }}>Results for "{searchQuery || 'All'}"</h2>
        <button style={{ backgroundColor: '#e0e0e0', border: 'none', padding: '4px 12px', borderRadius: '15px', fontSize: '12px', color: '#333' }}>All Filters</button>
      </div>
      {filteredCourses.length > 0 ? filteredCourses.map((course, idx) => (
        <div key={idx} style={{ ...styles.card, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginBottom: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#000', marginBottom: '4px' }}>{course.title}</div>
              <div style={{ fontSize: '11px', color: '#666' }}>Sat - Sun</div>
              <div style={{ fontSize: '11px', color: '#666' }}>Mr. Aung Aung</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#000', marginBottom: '8px' }}>{course.price}</div>
              <button 
                onClick={onEnrollClick}
                className="clickable"
                style={{ backgroundColor: '#d92121', color: 'white', border: 'none', padding: '6px 20px', borderRadius: '15px', fontWeight: 'bold', fontSize: '12px' }}
              >
                Enroll
              </button>
            </div>
          </div>
        </div>
      )) : <p style={{ textAlign: 'center', color: '#888' }}>No courses found.</p>}
    </div>
  );
};

const AboutUsView = () => (
  <div style={{ padding: '20px', color: '#333' }}>
    <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '15px' }}>About Us</h2>
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', lineHeight: '1.6' }}>
      <p>KBZPay Education is a dedicated platform designed to bridge the gap between students and top-tier educational institutions in Myanmar.</p>
      <p style={{ marginTop: '10px' }}>Our mission is to make quality education accessible and payments seamless for everyone, everywhere.</p>
    </div>
  </div>
);

const ContactUsView = () => (
  <div style={{ padding: '20px' }}>
    <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>Contact Us</h2>
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px' }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontWeight: 'bold', color: '#3832a8' }}>Hotline</div>
        <div style={{ color: '#000' }}>+95 9 123 456 789</div>
      </div>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontWeight: 'bold', color: '#3832a8' }}>Email</div>
        <div style={{ color: '#000' }}>support@kbzpay-edu.com</div>
      </div>
      <div>
        <div style={{ fontWeight: 'bold', color: '#3832a8' }}>Address</div>
        <div style={{ color: '#000' }}>No. 123, Pyay Road, Yangon, Myanmar.</div>
      </div>
    </div>
  </div>
);

const TermsOfServiceView = () => (
  <div style={{ padding: '20px' }}>
    <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>Terms of Service</h2>
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', fontSize: '13px', lineHeight: '1.5', color: '#555' }}>
      <h3 style={{ color: '#000' }}>1. Acceptance</h3>
      <p>By using this app, you agree to our terms of processing payments and enrollment data.</p>
      <h3 style={{ color: '#000', marginTop: '15px' }}>2. Refunds</h3>
      <p>Course fee refunds are subject to the specific policy of the chosen Education Center.</p>
      <h3 style={{ color: '#000', marginTop: '15px' }}>3. Privacy</h3>
      <p>We value your data security. Your information is encrypted and never shared with third parties without consent.</p>
    </div>
  </div>
);

const HistoryView = () => (
  <div style={{ padding: '20px' }}>
    <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px', color: '#000' }}>Enrollment History</h2>
    {[
      { title: 'English 4 Skills', center: 'KMD Education Center', date: 'Oct 12, 2025', status: 'Completed', price: '345,000 MMK' },
      // { title: 'Japanese N5', center: 'Strategy First', date: 'Nov 05, 2025', status: 'In Progress', price: '150,000 MMK' },
      // { title: 'IELTS Foundation', center: 'Wall Street English', date: 'Jan 20, 2026', status: 'Pending', price: '500,000 MMK' }
    ].map((item, idx) => (
      <div key={idx} style={{ ...styles.card, borderLeft: '5px solid #3832a8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '10px', color: '#888', fontWeight: 'bold' }}>{item.date}</span>
          <span style={{ 
            fontSize: '10px', 
            padding: '2px 8px', 
            borderRadius: '10px', 
            backgroundColor: item.status === 'Completed' ? '#e8f5e9' : '#fff3e0',
            color: item.status === 'Completed' ? '#2e7d32' : '#ef6c00'
          }}>{item.status}</span>
        </div>
        <div style={{ fontWeight: 'bold', fontSize: '15px', color: '#000' }}>{item.title}</div>
        <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{item.center}</div>
        <div style={{ textAlign: 'right', fontWeight: 'bold', color: '#3832a8', fontSize: '13px', marginTop: '5px' }}>{item.price}</div>
      </div>
    ))}
  </div>
);

const SchoolListView = ({ onCardClick }) => (
  <div style={{ padding: '20px' }}>
    <div style={styles.searchContainer}>
      <span style={styles.searchIconPos}><SearchIcon /></span>
      <input type="text" defaultValue="KMD" style={styles.searchInput} />
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '15px' }}>
      <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#000' }}>Featured Centers</h2>
      <button style={{ backgroundColor: '#e0e0e0', border: 'none', padding: '4px 12px', borderRadius: '15px', fontSize: '12px', color: '#333' }}>All Filters</button>
    </div>
    {[
      { name: 'KMD Education Center', loc: 'Yangon' },
      { name: 'KMD Education Center', loc: 'Mandalay' }
    ].map((school, idx) => (
      <div key={idx} className="clickable" onClick={onCardClick} style={{ ...styles.card, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginBottom: '15px' }}>
        <div style={styles.cardContent}>
          <img src="https://via.placeholder.com/100x80" alt="Center" style={styles.cardImage} />
          <div style={styles.cardText}>
            <h3 style={styles.centerName}>{school.name}</h3>
            <div style={styles.location}><MapIcon /> {school.loc}</div>
            <div style={styles.rating}><StarIcon /> 4.8 rating</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px', paddingLeft: '5px' }}>
          {['L4DC', 'L5DC', 'GED'].map(tag => (
            <span key={tag} style={{ backgroundColor: '#f0f0f0', padding: '4px 12px', borderRadius: '12px', fontSize: '10px', color: '#666', border: '1px solid #ddd' }}>{tag}</span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const MenuView = ({ onBack, onCourseClick, onSchoolClick, onHistoryClick, onAboutClick, onContactClick, onTermsClick }) => (
  <div style={{ backgroundColor: 'white', height: '100%', display: 'flex', flexDirection: 'column' }}>
    <header style={styles.header}>
      <div style={styles.headerTop}>
        <MenuIcon onClick={onBack} />
        <h1 style={styles.title}>KBZPAY EDUCATION</h1>
        <span style={{ fontSize: '24px' }}>🔔</span>
      </div>
    </header>
    <div style={{ padding: '30px 20px' }}>
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px', color: 'black' }}>Menu</h2>
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '15px', 
        padding: '10px 0', 
        border: '1px solid #ddd',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
      }}>
        {[
          'Home', 'Course', 'School', 'History', 'About Us', 'Contact Us', 'Terms of Service'
        ].map((item, idx) => (
          <div 
            key={idx} 
            className="clickable"
            onClick={() => {
              if (item === 'Home') onBack();
              else if (item === 'Course') onCourseClick();
              else if (item === 'School') onSchoolClick();
              else if (item === 'History') onHistoryClick();
              else if (item === 'About Us') onAboutClick();
              else if (item === 'Contact Us') onContactClick();
              else if (item === 'Terms of Service') onTermsClick();
            }}
            style={{ 
              padding: '12px 25px', 
              fontSize: '16px', 
              fontWeight: 'bold', 
              color: 'black',
              borderBottom: idx === 6 ? 'none' : '1px solid #f0f0f0'
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <div style={{ marginTop: '50px', textAlign: 'center' }}>
        <div style={{ width: '80%', height: '1px', backgroundColor: '#666', margin: '0 auto 15px' }}></div>
        <p style={{ fontSize: '12px', fontWeight: 'bold', color: 'black' }}>
          © Copyright KBZPay 2025. All rights reserved.
        </p>
      </div>
    </div>
  </div>
);

const PaymentSuccessView = ({ onDone }) => (
  <div style={{ backgroundColor: 'white', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ width: '100%', height: '120px', backgroundColor: '#3832a8' }} />
    <div style={{ marginTop: '-40px', textAlign: 'center', width: '100%', padding: '0 20px' }}>
      <div style={{ backgroundColor: '#4a89f3', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white', fontSize: '40px' }}>✓</div>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '30px', color:'Black' }}>Payment Successful</h2>
      <div style={{ backgroundColor: '#f8f9fa', borderRadius: '15px', padding: '30px 20px', textAlign: 'left', border: '1px solid #eee', marginBottom: '40px' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '20px', fontSize: '16px', color:'Black' }}>Enrollment Confirm</div>
        <div style={{ display: 'flex', marginBottom: '15px', color:'Black' }}><span style={{ width: '80px', fontWeight: 'bold' }}>Center:</span><span>KMD Education Center</span></div>
        <div style={{ display: 'flex', marginBottom: '15px' ,color:'Black'}}><span style={{ width: '80px', fontWeight: 'bold' }}>Course:</span><span>English Basic</span></div>
        <div style={{ display: 'flex' }}><span style={{ width: '80px', fontWeight: 'bold', color:'Black' }}>Period:</span><span style={{ color:'Black' }}>2 Months</span></div>
      </div>
      <button onClick={onDone} className="clickable" style={{ width: '80%', backgroundColor: '#3832a8', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', fontWeight: 'bold', fontSize: '16px' }}>DONE</button>
      <div style={{ marginTop: 'auto', padding: '40px 0', fontSize: '12px', color: '#888' }}>Secure Payment Powered By KBZPay</div>
    </div>
  </div>
);

const DetailView = ({ onEnrollClick }) => (
  <div style={{ padding: '20px' }}>
    <div style={styles.searchContainer}><span style={styles.searchIconPos}><SearchIcon /></span><input type="text" defaultValue="KMD" style={styles.searchInput} /></div>
    <div style={{...styles.card, marginTop: '20px', backgroundColor: '#e5ecff'}}><div style={styles.cardContent}><img src="https://via.placeholder.com/100x80" alt="Center" style={styles.cardImage} /><div style={styles.cardText}><h3 style={styles.centerName}>KMD Education Center</h3><div style={styles.location}><MapIcon /> Yangon</div><div style={styles.rating}><StarIcon /> 4.8 rating</div></div></div></div>
    <div style={{marginTop: '20px'}}><h4 style={{marginBottom: '10px',color: '#444'}}>Description</h4><p style={{fontSize: '13px', lineHeight: '1.5', color: '#444'}}>Established in 1986, KMD is a pioneer in Myanmar's ICT education sector...</p></div>
    <div style={{...styles.card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px'}}>
        <div><div style={{fontWeight: 'bold', fontSize: '14px',color: '#444'}}>English Basic</div><div style={{fontSize: '12px', color: '#888'}}>Sat-Sun</div><div style={{fontSize: '12px', color: '#888'}}>Mr. Aung Aung</div></div>
        <div><div style={{fontWeight: 'bold', fontSize: '14px',color: '#444'}}>5000MMK</div><button onClick={onEnrollClick} className="clickable" style={{backgroundColor: '#d92121', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '20px', fontWeight: 'bold'}}>Enroll</button></div>
    </div>
  </div>
);

const ConfirmEnrollView = ({ onRegister, onBack }) => (
  <div style={{ padding: '20px' }}>
    <h2 style={{ textAlign: 'center', color: '#3832a8', fontSize: '20px', marginBottom: '20px' }}>Confirm Enrollment</h2>
    <div style={{ backgroundColor: 'white', borderRadius: '15px', padding: '20px', border: '1px solid #eee' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '18px',color:'black' }}>Course Summary</h3>
      {[{ label: 'Center Name:', value: 'KMD Education Center' }, { label: 'Course:', value: 'English' }, { label: 'Location:', value: 'YGN' }, { label: 'Schedule:', value: '1AM to 2 AM' }, { label: 'Instructor Name:', value: 'Chi Chi' }, { label: 'Service Year:', value: '3 Years' }].map((item, idx) => (
        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '14px' }}><span style={{ fontWeight: '500', color: '#333' }}>{item.label}</span><span style={{ fontWeight: 'bold', color: '#000' }}>{item.value}</span></div>
      ))}
      <div style={{ borderTop: '1px solid #000', margin: '20px 0', paddingTop: '15px', display: 'flex', justifyContent: 'space-between' }}><span style={{ fontSize: '18px', fontWeight: 'bold', color: '#3832a8' }}>Total :</span><span style={{ fontSize: '18px', fontWeight: 'bold', color: '#3832a8' }}>345,000 MMK</span></div>
    </div>
    <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}><button onClick={onRegister} className="clickable" style={{ flex: 1, backgroundColor: '#3832a8', color: 'white', border: 'none', padding: '12px', borderRadius: '10px', fontWeight: 'bold' }}>Register Now</button><button onClick={onBack} className="clickable" style={{ flex: 1, backgroundColor: '#3832a8', color: 'white', border: 'none', padding: '12px', borderRadius: '10px', fontWeight: 'bold' }}>Back</button></div>
  </div>
);

const RegistrationFormView = ({ onConfirm, onBack }) => (
  <div style={{ padding: '20px' }}>
    <h2 style={{ textAlign: 'center', color: '#3832a8', fontSize: '20px', marginBottom: '20px', fontWeight: 'bold' }}>Student Registration Form</h2>
    <div style={{ backgroundColor: '#ffffff', borderRadius: '40px', padding: '40px 25px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', minHeight: '450px' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '20px', fontWeight: 'bold', color: '#000' }}>Course Name - English</h3>
      <div style={{ fontWeight: 'bold', marginBottom: '25px', fontSize: '15px', color: '#000' }}>Student Information</div>
      {[{ label: 'Name:', placeholder: 'Enter Name' }, { label: 'Age:', placeholder: 'Enter Age' }, { label: 'Phone:', placeholder: 'Enter Phone No' }, { label: 'Email:', placeholder: 'Enter Gmail' }, { label: 'Education Background:', placeholder: 'Enter Background' }].map((field, idx) => (
        <div key={idx} style={{ display: 'flex', flexDirection: 'column', marginBottom: '15px' }}><span style={{ fontWeight: 'bold', color: '#000', marginBottom: '5px', fontSize: '14px' }}>{field.label}</span><input type="text" placeholder={field.placeholder} style={styles.formInput} /></div>
      ))}
      <div style={{ marginTop: '30px' }}><button onClick={onConfirm} className="clickable" style={styles.confirmBtn}>Confirm</button></div>
    </div>
  </div>
);

// --- STYLES ---

const styles = {
  browserCenterWrapper: { display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100vw', height: '100vh', backgroundColor: '#3b3b3b', margin: 0 },
  phoneContainer: { width: '375px', height: '90vh', maxHeight: '812px', backgroundColor: '#f5f7fb', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 4px 30px rgba(0,0,0,0.3)' },
  header: { backgroundColor: '#3832a8', padding: '45px 20px 20px 20px', color: 'white', flexShrink: 0 },
  headerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: '18px', fontWeight: 'bold', margin: 0 },
  searchSection: { padding: '20px 20px 10px 20px' },
  searchContainer: { position: 'relative', boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)', borderRadius: '25px', backgroundColor: 'white' },
  searchIconPos: { position: 'absolute', left: '15px', top: '10px' },
  searchInput: { width: '100%', padding: '12px 12px 12px 50px', borderRadius: '25px', border: 'none', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
  scrollContent: { flex: 1, overflowY: 'auto' },
  section: { padding: '15px 20px' },
  sectionTitle: { fontSize: '17px', fontWeight: 'bold', marginBottom: '15px', color: '#111' },
  categoryGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' },
  categoryBox: { height: '65px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '11px', fontWeight: 'bold', textAlign: 'center' },
  card: { backgroundColor: 'white', borderRadius: '15px', padding: '15px', marginBottom: '15px', cursor: 'pointer' },
  cardContent: { display: 'flex', gap: '15px' },
  cardImage: { width: '85px', height: '65px', borderRadius: '10px', objectFit: 'cover' },
  cardText: { display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  centerName: { margin: '0 0 5px 0', fontSize: '15px', fontWeight: 'bold',color: '#090909' },
  location: { fontSize: '13px', color: '#666', marginBottom: '4px' },
  rating: { fontSize: '13px', color: '#666' },
  formInput: { width: '100%', border: 'none', borderRadius: '10px', backgroundColor: '#f9f4f4', color: '#070505', padding: '12px 15px', outline: 'none', fontSize: '14px', boxSizing: 'border-box' },
  confirmBtn: { width: '100%', backgroundColor: '#3832a8', color: '#f7f1f1', border: 'none', padding: '14px', borderRadius: '15px', fontWeight: 'bold', fontSize: '16px' }
};