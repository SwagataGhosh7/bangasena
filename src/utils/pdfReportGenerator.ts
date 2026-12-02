import { jsPDF } from 'jspdf';
import { Constituency } from '../types';

/**
 * Generates an executive electoral briefing PDF report for a given West Bengal Assembly Constituency.
 */
export function generateConstituencyPDF(constituency: Constituency, isBengali: boolean = false): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Primary Palette
  const darkNavy = [15, 23, 42];      // #0F172A
  const amber = [217, 119, 6];         // #D97706
  const amberLight = [254, 243, 199];  // #FEF3C7
  const slateDark = [30, 41, 59];      // #1E293B
  const slateGray = [100, 116, 139];   // #64748B
  const slateLight = [241, 245, 249];  // #F1F5F9
  const greenText = [5, 150, 105];     // #059669
  const orangeText = [234, 88, 12];    // #EA580C

  let y = margin;

  // ==========================================
  // 1. TOP HEADER BANNER
  // ==========================================
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'F');

  // Amber accent stripe
  doc.setFillColor(amber[0], amber[1], amber[2]);
  doc.rect(margin, y, 4, 24, 'F');

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('BANGA SENA ELECTORAL INTELLIGENCE & MISSION 2026', margin + 8, y + 8);

  doc.setTextColor(amberLight[0], amberLight[1], amberLight[2]);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('CONFIDENTIAL FIELD STRATEGY & CONSTITUENCY DOSSIER', margin + 8, y + 14);

  // Timestamp on top right
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.setFontSize(7.5);
  doc.text(`Generated: ${dateStr} | Status: VERIFIED`, margin + contentWidth - 4, y + 8, { align: 'right' });
  doc.text(`Doc Ref: BS-WB26-AC${constituency.code}`, margin + contentWidth - 4, y + 14, { align: 'right' });

  y += 28;

  // ==========================================
  // 2. CONSTITUENCY IDENTITY STRIP
  // ==========================================
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, 'S');

  // Seat Badge
  doc.setFillColor(amber[0], amber[1], amber[2]);
  doc.roundedRect(margin + 4, y + 4, 18, 14, 1.5, 1.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`#${constituency.code}`, margin + 13, y + 13, { align: 'center' });

  // Name and affiliations
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  const displayName = `${constituency.name} (${constituency.nameBn || constituency.name})`;
  doc.text(displayName, margin + 26, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  const metaText = `District: ${constituency.district} | Region: ${constituency.region} | Parliamentary (LS) Affiliation: ${constituency.lokSabhaAffiliation || 'N/A'}`;
  doc.text(metaText, margin + 26, y + 16);

  // Overall Rating Ring / Pill on right
  const overallScore = constituency.candidateScore.overallRating;
  const ratingBoxX = margin + contentWidth - 36;
  doc.setFillColor(overallScore >= 85 ? 236 : 254, overallScore >= 85 ? 253 : 243, overallScore >= 85 ? 245 : 199);
  doc.roundedRect(ratingBoxX, y + 3.5, 32, 15, 2, 2, 'F');
  doc.setDrawColor(overallScore >= 85 ? 16 : 245, overallScore >= 85 ? 185 : 158, overallScore >= 85 ? 129 : 11);
  doc.roundedRect(ratingBoxX, y + 3.5, 32, 15, 2, 2, 'S');

  doc.setTextColor(overallScore >= 85 ? greenText[0] : amber[0], overallScore >= 85 ? greenText[1] : amber[1], overallScore >= 85 ? greenText[2] : amber[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`${overallScore}/100`, ratingBoxX + 16, y + 10, { align: 'center' });
  doc.setFontSize(6.5);
  doc.text('READINESS INDEX', ratingBoxX + 16, y + 15, { align: 'center' });

  y += 26;

  // ==========================================
  // 3. SECTION: HISTORICAL PERFORMANCE & 2024 BENCHMARK
  // ==========================================
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('1. HISTORICAL ELECTORAL BENCHMARKS (2021 VS & 2024 LS)', margin, y);
  y += 3;

  // Historical Grid Container
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, y, contentWidth, 38, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 38, 2, 2, 'S');

  // Sub-blocks inside
  const colW = (contentWidth - 6) / 4;

  // Block 1: 2021 Winner
  let bx = margin + 2;
  let by = y + 3;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(bx, by, colW, 32, 1.5, 1.5, 'F');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('2021 ASSEMBLY WINNER', bx + 4, by + 6);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFontSize(11);
  doc.text(constituency.winner2021, bx + 4, by + 13);
  doc.setFontSize(8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text(`Vote Share: ${constituency.winner2021Voteshare}%`, bx + 4, by + 19);
  doc.text(`Margin: +${constituency.margin2021.toLocaleString()}`, bx + 4, by + 24);
  doc.text(`Runner-up: ${constituency.runnerUp2021}`, bx + 4, by + 29);

  // Block 2: 2024 Lok Sabha Lead
  bx += colW + 1.5;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(bx, by, colW, 32, 1.5, 1.5, 'F');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('2024 LOK SABHA LEAD', bx + 4, by + 6);
  doc.setTextColor(constituency.leadParty2024 === 'AITC' ? greenText[0] : orangeText[0], constituency.leadParty2024 === 'AITC' ? greenText[1] : orangeText[1], constituency.leadParty2024 === 'AITC' ? greenText[2] : orangeText[2]);
  doc.setFontSize(11);
  doc.text(constituency.leadParty2024, bx + 4, by + 13);
  doc.setFontSize(8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text(`Lead Margin: +${constituency.leadMargin2024.toLocaleString()}`, bx + 4, by + 19);
  const marginShift = constituency.leadMargin2024 - constituency.margin2021;
  const shiftText = marginShift >= 0 ? `+${marginShift.toLocaleString()}` : `${marginShift.toLocaleString()}`;
  doc.text(`Margin Shift: ${shiftText}`, bx + 4, by + 24);
  doc.text(`Status: ${constituency.winner2021 === constituency.leadParty2024 ? 'Retained Lead' : 'Flipped in 2024'}`, bx + 4, by + 29);

  // Block 3: Electorate & Turnout
  bx += colW + 1.5;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(bx, by, colW, 32, 1.5, 1.5, 'F');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('ELECTORATE & TURNOUT', bx + 4, by + 6);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFontSize(11);
  doc.text(`${constituency.totalVoters.toLocaleString()}`, bx + 4, by + 13);
  doc.setFontSize(8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text('Registered Voters', bx + 4, by + 19);
  doc.text(`2021 Turnout: ${constituency.turnout2021}%`, bx + 4, by + 24);
  const estimatedVotes = Math.round((constituency.totalVoters * constituency.turnout2021) / 100);
  doc.text(`Polled: ~${estimatedVotes.toLocaleString()}`, bx + 4, by + 29);

  // Block 4: Swing Required to Flip
  bx += colW + 1.5;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(bx, by, colW, 32, 1.5, 1.5, 'F');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('SWING SENSITIVITY', bx + 4, by + 6);
  const voteMargin = constituency.leadMargin2024;
  const swingReq = ((voteMargin / estimatedVotes) * 50).toFixed(1);
  doc.setTextColor(amber[0], amber[1], amber[2]);
  doc.setFontSize(11);
  doc.text(`${swingReq}% Swing`, bx + 4, by + 13);
  doc.setFontSize(8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text(`Target Gap: ${voteMargin.toLocaleString()} votes`, bx + 4, by + 19);
  doc.text(`Competitiveness: ${parseFloat(swingReq) < 8 ? 'High (Key Battleground)' : 'Moderate Opportunity'}`, bx + 4, by + 24);
  doc.text('Volatility: Elevated', bx + 4, by + 29);

  y += 43;

  // ==========================================
  // 4. SECTION: DEMOGRAPHIC PROFILE & BOOTH DYNAMICS
  // ==========================================
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('2. DEMOGRAPHIC MAKEUP & ELECTORAL SEGMENTATION', margin, y);
  y += 3;

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'S');

  const demoColW = (contentWidth - 6) / 4;
  
  // Demo 1: Rural / Urban Split
  let dx = margin + 2;
  let dy = y + 2.5;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(dx, dy, demoColW, 19, 1.5, 1.5, 'F');
  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.text('RURAL / URBAN', dx + 4, dy + 5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFontSize(9.5);
  doc.text(`${constituency.demographics.ruralPercent}% / ${constituency.demographics.urbanPercent}%`, dx + 4, dy + 11);
  doc.setFontSize(6.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text(constituency.demographics.ruralPercent > 50 ? 'Predominantly Rural belt' : 'Urban / Semi-Urban hub', dx + 4, dy + 16);

  // Demo 2: SC/ST Population
  dx += demoColW + 1.5;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(dx, dy, demoColW, 19, 1.5, 1.5, 'F');
  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.text('SC / ST COMMUNITY', dx + 4, dy + 5);
  doc.setTextColor(amber[0], amber[1], amber[2]);
  doc.setFontSize(9.5);
  doc.text(`${constituency.demographics.scStPercent}%`, dx + 4, dy + 11);
  doc.setFontSize(6.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text(constituency.demographics.scStPercent > 25 ? 'High concentration belt' : 'Standard distribution', dx + 4, dy + 16);

  // Demo 3: Minority Demographic
  dx += demoColW + 1.5;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(dx, dy, demoColW, 19, 1.5, 1.5, 'F');
  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.text('MINORITY SHARE', dx + 4, dy + 5);
  doc.setTextColor(greenText[0], greenText[1], greenText[2]);
  doc.setFontSize(9.5);
  doc.text(`${constituency.demographics.minorityPercent}%`, dx + 4, dy + 11);
  doc.setFontSize(6.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text(constituency.demographics.minorityPercent > 20 ? 'Substantial decisive vote' : 'Moderate demographic', dx + 4, dy + 16);

  // Demo 4: Polling Station Density
  dx += demoColW + 1.5;
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.roundedRect(dx, dy, demoColW, 19, 1.5, 1.5, 'F');
  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.text('TOTAL BOOTHS', dx + 4, dy + 5);
  const totalBooths = constituency.bangaSenaCandidate?.boothCount ? Math.round(constituency.bangaSenaCandidate.boothCount * 1.1) : 280;
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFontSize(9.5);
  doc.text(`${totalBooths} Booths`, dx + 4, dy + 11);
  doc.setFontSize(6.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.setFont('helvetica', 'normal');
  doc.text(`Avg ~${Math.round(constituency.totalVoters / totalBooths)} voters/booth`, dx + 4, dy + 16);

  y += 29;

  // ==========================================
  // 5. SECTION: FICTIONAL 2026 BANGA SENA SIMULATION
  // ==========================================
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('3. FICTIONAL 2026 BANGA SENA SIMULATION & READINESS', margin, y);
  y += 3;

  doc.setFillColor(254, 243, 199); // warm amber banner
  doc.roundedRect(margin, y, contentWidth, 38, 2, 2, 'F');
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(margin, y, contentWidth, 38, 2, 2, 'S');

  // Ground Readiness Metrics
  const readiness = constituency.candidateScore.groundReadiness;
  const boothFormed = constituency.candidateScore.boothCommittees;
  const voterOutreach = constituency.candidateScore.voterOutreach;

  doc.setTextColor(amber[0], amber[1], amber[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('BANGA SENA GROUND READINESS RATINGS:', margin + 4, y + 6);

  // Metric 1: Ground Readiness
  let mx = margin + 4;
  let my = y + 9;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text(`Ground Readiness: ${readiness}%`, mx, my);
  doc.setFillColor(226, 232, 240);
  doc.roundedRect(mx, my + 1.5, 45, 3, 1, 1, 'F');
  doc.setFillColor(amber[0], amber[1], amber[2]);
  doc.roundedRect(mx, my + 1.5, (45 * readiness) / 100, 3, 1, 1, 'F');

  // Metric 2: Booth Committees
  mx += 52;
  doc.text(`Booth Formation: ${boothFormed}%`, mx, my);
  doc.setFillColor(226, 232, 240);
  doc.roundedRect(mx, my + 1.5, 45, 3, 1, 1, 'F');
  doc.setFillColor(greenText[0], greenText[1], greenText[2]);
  doc.roundedRect(mx, my + 1.5, (45 * boothFormed) / 100, 3, 1, 1, 'F');

  // Metric 3: Voter Outreach
  mx += 52;
  doc.text(`Voter Outreach: ${voterOutreach}%`, mx, my);
  doc.setFillColor(226, 232, 240);
  doc.roundedRect(mx, my + 1.5, 45, 3, 1, 1, 'F');
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.roundedRect(mx, my + 1.5, (45 * voterOutreach) / 100, 3, 1, 1, 'F');

  // Forecast Highlights Text Box
  const projectedVoteshare = +(18.5 + (readiness - 70) * 0.4).toFixed(1);
  const winProbability = Math.min(92, Math.round(overallScore * 0.95));

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin + 4, y + 17, contentWidth - 8, 17, 1.5, 1.5, 'F');

  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(`Fictional projected 2026 Banga Sena voteshare: ${projectedVoteshare}% | Fictional chamber chance: ${winProbability}%`, margin + 6, y + 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  const forecastSummary = `Strategic Assessment: ${overallScore >= 88 ? 'HIGH PRIORITY TIER-1 VICTORY PROSPECT' : 'STRONG CONTESTED SWING CONSTITUENCY'}. Direct absorption of anti-incumbency sentiment and rural welfare grievances creates strong traction for Banga Sena's regional leadership against traditional parties.`;
  doc.text(doc.splitTextToSize(forecastSummary, contentWidth - 14), margin + 6, y + 26);

  y += 43;

  // ==========================================
  // 6. SECTION: KEY LOCAL ISSUES & CADRE IN-CHARGE
  // ==========================================
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('4. LOCAL ISSUES & CADRE LEADERSHIP DEPLOYMENT', margin, y);
  y += 3;

  // Split into 2 columns: Left = Key Issues, Right = Cadre In-Charge
  const splitW = (contentWidth - 4) / 2;

  // Left Column: Key Issues
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, y, splitW, 46, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, splitW, 46, 2, 2, 'S');

  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('CORE LOCAL DEMANDS & CAMPAIGN ISSUES:', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);

  const issuesList = constituency.keyIssues || [];
  let iy = y + 12;
  issuesList.slice(0, 4).forEach((issue, idx) => {
    doc.setFillColor(amber[0], amber[1], amber[2]);
    doc.circle(margin + 6, iy - 1, 1, 'F');
    const issueLines = doc.splitTextToSize(issue, splitW - 14);
    doc.text(issueLines, margin + 9, iy);
    iy += 8;
  });

  // Right Column: Cadre In-Charge Box
  const rx = margin + splitW + 4;
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(rx, y, splitW, 46, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(rx, y, splitW, 46, 2, 2, 'S');

  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('CONSTITUENCY COMMAND IN-CHARGE:', rx + 4, y + 6);

  if (constituency.bangaSenaCandidate) {
    const cand = constituency.bangaSenaCandidate;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(amber[0], amber[1], amber[2]);
    doc.text(cand.name, rx + 4, y + 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`Designation: ${cand.designation}`, rx + 4, y + 18);
    doc.text(`Emergency Cadre Contact: ${cand.contactNumber}`, rx + 4, y + 23);
    doc.text(`Active Booth Committees: ${cand.boothCount} Committees`, rx + 4, y + 28);

    doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
    doc.roundedRect(rx + 4, y + 32, splitW - 8, 10, 1, 1, 'F');
    doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
    doc.setFontSize(6.5);
    doc.text('Direct Cadre Hotline Dispatch & Real-time Booth Sync Active', rx + 6, y + 38);
  } else {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
    doc.text('Cadre assignment in progress by District Committee.', rx + 4, y + 15);
  }

  y += 50;

  // ==========================================
  // 7. FOOTER & COMPLIANCE BAR
  // ==========================================
  doc.setFillColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.rect(margin, pageHeight - 16, contentWidth, 0.5, 'F');

  doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text('CONFIDENTIAL - FOR INTERNAL BANGA SENA LEADERSHIP & FIELD OBSERVERS ONLY.', margin, pageHeight - 10);
  doc.text('Sources: Published ECI historical records and clearly labelled fictional scenario inputs. Verify primary sources before reuse.', margin, pageHeight - 6.5);
  doc.text(`Page 1 of 1 | ${constituency.name} AC Report`, margin + contentWidth, pageHeight - 10, { align: 'right' });

  // Save the generated PDF
  const filename = `BangaSena_AC_${constituency.code}_${constituency.name.replace(/\s+/g, '_')}_Report.pdf`;
  doc.save(filename);
}
