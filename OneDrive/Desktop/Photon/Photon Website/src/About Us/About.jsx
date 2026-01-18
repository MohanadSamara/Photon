import Header from '../Header/Header';
import Footer from '../Footer/Footer';

import SUPPLY from '../assets/SUPPLY.jpg';
import DESIGN1 from '../assets/DESIGN1.jpg';
import DESIGN2 from '../assets/DESIGN2.jpg';
import INSTALL1 from '../assets/INSTALL1.jpg';
import INSTALL2 from '../assets/INSTALL2.jpg';
import COMMISSION1 from '../assets/COMMISSION1.jpg';
import COMMISSION2 from '../assets/COMMISSION2.jpg';
import MAINCLIENTS from '../assets/MAINCLIENTS.jpg';
import Product_Range from '../assets/Product Range.jpg';

import styles from './About.module.css';

function About() {
    return (
        <div>
            <Header />

            <div className={styles.aboutPage}>
                {/* Page header */}
                <h1 className={styles.aboutTitle}>ABOUT US</h1>
                <h2 className={styles.aboutSubtitle}>Company profile</h2>

                <p className={styles.aboutIntro}>
                    Poton Import &amp; Export Company was established in 2004 in Jordan as a company
                    specializing in low and medium pressure systems and automated control systems.
                    Our main activities include:
                </p>

                {/* SUPPLY */}
                <div className={styles.sectionWrapper}>
                    <div className={styles.sectionText}>
                        <h3 className={styles.sectionHeading}>SUPPLY</h3>
                        <p className={styles.sectionParagraph}>
                            Of switchgears and automation products; we provide local and Middle East
                            markets with:
                        </p>
                        <ul className={styles.bulletList}>
                            <li>ACB, MCCB, MCB, CONTROLGEAR, PLC, SCADA and AUTOMATION products.</li>
                            <li>Type tested panels and enclosure systems.</li>
                            <li>Synchronization, ATS and generator controls.</li>
                            <li>Safety relays, digital metering, power quality and power management products and software.</li>
                            <li>Power factor correction and harmonic filter products.</li>
                            <li>UPS and bypass switches.</li>
                            <li>Terminals, cable joints, accessories and labelling systems.</li>
                            <li>Building Management System (BMS); software, actuators, valves, etc.</li>
                            <li>Gas meters and control panels.</li>
                            <li>Medium voltage panels and Ring Main Units.</li>
                            <li>PV combiner boxes, connectors and SCADA.</li>
                        </ul>
                    </div>

                    <div className={styles.sectionImage}>
                        <img src={SUPPLY} alt="Supply" className={styles.mainImage} />
                    </div>
                </div>

                {/* DESIGN */}
                <div className={styles.sectionWrapper}>
                    <div className={styles.sectionText}>
                        <h3 className={styles.sectionHeading}>DESIGN</h3>
                        <p className={styles.sectionParagraph}>
                            Design of photovoltaic, medium and low voltage systems using the most
                            advanced EATON software.
                        </p>
                    </div>

                    <div className={styles.sectionImage}>
                        <div className={styles.multiImageRow}>
                            <img src={DESIGN1} alt="Design 1" className={styles.secondaryImage} />
                            <img src={DESIGN2} alt="Design 2" className={styles.secondaryImage} />
                        </div>
                    </div>
                </div>

                {/* INSTALL */}
                <div className={styles.sectionWrapper}>
                    <div className={styles.sectionText}>
                        <h3 className={styles.sectionHeading}>INSTALL</h3>
                        <p className={styles.sectionParagraph}>
                            Installation of photovoltaic electrical and mechanical equipment.
                        </p>
                    </div>

                    <div className={styles.sectionImage}>
                        <div className={styles.multiImageRow}>
                            <img src={INSTALL1} alt="Installation 1" className={styles.secondaryImage} />
                            <img src={INSTALL2} alt="Installation 2" className={styles.secondaryImage} />
                        </div>
                    </div>
                </div>

                {/* COMMISSION */}
                <div className={styles.sectionWrapper}>
                    <div className={styles.sectionText}>
                        <h3 className={styles.sectionHeading}>COMMISSION</h3>
                        <p className={styles.sectionParagraph}>
                            We provide commissioning services for various electrical systems to
                            ensure safe, reliable and efficient operation.
                        </p>
                    </div>

                    <div className={styles.sectionImage}>
                        <div className={styles.multiImageRow}>
                            <img src={COMMISSION1} alt="Commission 1" className={styles.secondaryImage} />
                            <img src={COMMISSION2} alt="Commission 2" className={styles.secondaryImage} />
                        </div>
                    </div>
                </div>

                {/* PRODUCT RANGE */}
                <div className={styles.sectionWrapper}>
                    <div className={styles.sectionText}>
                        <h3 className={styles.sectionHeading}>PRODUCT RANGE</h3>
                        <ul className={styles.bulletList}>
                            <li>LV switchgear switchboards as per IEC standards.</li>
                            <li>Compartmentalized Form-4 cubicle type and non-compartment Form-2 construction.</li>
                            <li>Motor Control Centre (MCC).</li>
                            <li>Power Control Center (PCC) / PLC control panels / SCADA.</li>
                            <li>MCCB / MCB distribution boards.</li>
                            <li>Auto synchronizing / auto load sharing DG control panels.</li>
                            <li>Auto mains failure (AMF) control panels.</li>
                            <li>Variable speed drive / soft starter panels.</li>
                            <li>Control panels for air conditioning / HVAC systems.</li>
                            <li>Control panels for processing plants (STP, desalination plant, etc.).</li>
                            <li>Automatic power factor correction panels.</li>
                            <li>Harmonic filter panels.</li>
                            <li>Package substations.</li>
                            <li>Stadium lighting control panels.</li>
                            <li>AC &amp; DC distribution boards.</li>
                            <li>Metering panels / cabinets.</li>
                            <li>Annunciation panels.</li>
                            <li>
                                Feeder pillars 1600A / 800A / 400A as per MHEW / DPC / RAECO specifications
                                (street lighting feeder pillars).
                            </li>
                            <li>School panels as per MOE standards.</li>
                            <li>Other built panels.</li>
                        </ul>
                    </div>

                    <div className={styles.sectionImage}>
                        <img src={Product_Range} alt="Product Range" className={styles.mainImage} />
                    </div>
                </div>

                {/* MAIN CLIENTS */}
                <div className={styles.sectionWrapper}>
                    <div className={styles.sectionText}>
                        <h3 className={styles.sectionHeading}>MAIN CLIENTS</h3>
                        <ul className={styles.bulletList}>
                            <li>Al-Jazeera Poultry (Jordan).</li>
                            <li>Al-Youm Dairies (Jordan).</li>
                            <li>Al-Juneedi Dairies (Jordan).</li>
                            <li>Al-Manaseer Industrial Complex (Jordan).</li>
                            <li>Al-Manaseer Cement Factories (Jordan).</li>
                            <li>Iron &amp; steel factories (Jordan).</li>
                            <li>Jordan Tractors – Caterpillar (Jordan, Iraq).</li>
                            <li>Banks, hospitals and schools (Jordan, Iraq).</li>
                            <li>Water authority (Jordan, Qatar).</li>
                            <li>Renewable energy systems (photovoltaic).</li>
                            <li>Water pumping stations (Jordan, Qatar, Iraq).</li>
                            <li>Carbonate factories (Jordan, Syria, Morocco).</li>
                            <li>Katakeet Industrial Complex (Syria).</li>
                        </ul>
                    </div>

                    <div className={styles.sectionImage}>
                        <img src={MAINCLIENTS} alt="Main Clients" className={styles.mainImage} />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default About;
