import React, { useState, useMemo } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { 
  Calculator as CalcIcon, Lock, RefreshCw, Clock, Palette, Type, Hash, 
  Activity, QrCode, Timer, Search, ChevronRight, Calendar, DollarSign, 
  Percent, Layout, Brackets, Shield, Link, FileText, Radio, Binary, 
  Maximize, Globe, Circle, Box, ListTodo, StickyNote, Wallet, CreditCard, 
  Home, TrendingUp, CalendarDays, Thermometer, Zap, GraduationCap, 
  Droplet, ShieldAlert, Volume2, Mic, Key, Code, FileCode, FileJson, 
  List as ListIcon, SortAsc, Flag, Music, Heart, Check, Edit3, Paintbrush, 
  Container, Copy, Gauge, Hammer, Fuel, Tag, Baby, Dog, Star, HelpCircle, 
  Terminal, ShieldCheck, ZapOff, Eraser, Filter, Scissors, Map, Compass, Triangle, Sun, Database, Flame, Target, Image
} from 'lucide-react';

// Import Tool Components (1-50)
import Calculator from './tools/Calculator';
import PasswordGenerator from './tools/PasswordGenerator';
import UnitConverter from './tools/UnitConverter';
import TextConverter from './tools/TextConverter';
import BMICalculator from './tools/BMICalculator';
import ColorPalette from './tools/ColorPalette';
import Stopwatch from './tools/Stopwatch';
import Pomodoro from './tools/Pomodoro';
import QRGenerator from './tools/QRGenerator';
import NumberOperations from './tools/NumberOperations';
import AgeCalculator from './tools/AgeCalculator';
import CountdownTimer from './tools/CountdownTimer';
import CurrencyConverter from './tools/CurrencyConverter';
import PercentageCalculator from './tools/PercentageCalculator';
import MarkdownPreviewer from './tools/MarkdownPreviewer';
import JSONFormatter from './tools/JSONFormatter';
import Base64Tool from './tools/Base64Tool';
import URLEncoder from './tools/URLEncoder';
import LoremIpsum from './tools/LoremIpsum';
import WordCounter from './tools/WordCounter';
import MorseCode from './tools/MorseCode';
import BinaryConverter from './tools/BinaryConverter';
import HexToRGB from './tools/HexToRGB';
import RGBToHex from './tools/RGBToHex';
import BMRCalculator from './tools/BMRCalculator';
import BodyFatCalculator from './tools/BodyFatCalculator';
import AspectRatio from './tools/AspectRatio';
import TimezoneConverter from './tools/TimezoneConverter';
import CoinFlipper from './tools/CoinFlipper';
import DiceRoller from './tools/DiceRoller';
import RandomNumGen from './tools/RandomNumGen';
import DailyPlanner from './tools/DailyPlanner';
import QuickNotes from './tools/QuickNotes';
import ExpenseTracker from './tools/ExpenseTracker';
import TipCalculator from './tools/TipCalculator';
import LoanCalculator from './tools/LoanCalculator';
import SavingsCalculator from './tools/SavingsCalculator';
import DateDifference from './tools/DateDifference';
import TemperatureConverter from './tools/TemperatureConverter';
import SpeedConverter from './tools/SpeedConverter';
import GPACalculator from './tools/GPACalculator';
import WaterIntake from './tools/WaterIntake';
import CalorieBurner from './tools/CalorieBurner';
import PasswordStrength from './tools/PasswordStrength';
import TextToSpeech from './tools/TextToSpeech';
import SpeechToText from './tools/SpeechToText';
import UUIDGenerator from './tools/UUIDGenerator';
import HTMLEntityEncoder from './tools/HTMLEntityEncoder';
import CSVToJSON from './tools/CSVToJSON';
import JSONToCSV from './tools/JSONToCSV';

// Import Tool Components (51-100)
import SortList from './tools/SortList';
import ReverseText from './tools/ReverseText';
import SnakeCase from './tools/SnakeCase';
import CamelCase from './tools/CamelCase';
import KebabCase from './tools/KebabCase';
import RemoveDuplicates from './tools/RemoveDuplicates';
import FindReplace from './tools/FindReplace';
import LapStopwatch from './tools/LapStopwatch';
import DaysInMonth from './tools/DaysInMonth';
import LeapYearCheck from './tools/LeapYearCheck';
import WeekNumber from './tools/WeekNumber';
import RomanNumerals from './tools/RomanNumerals';
import NumberToWords from './tools/NumberToWords';
import BMIImperial from './tools/BMIImperial';
import Metronome from './tools/Metronome';
import GratitudeJournal from './tools/GratitudeJournal';
import HabitTracker from './tools/HabitTracker';
import SimpleDraw from './tools/SimpleDraw';
import ColorShades from './tools/ColorShades';
import VolumeConverter from './tools/VolumeConverter';
import PressureConverter from './tools/PressureConverter';
import TorqueConverter from './tools/TorqueConverter';
import AreaCalculator from './tools/AreaCalculator';
import FuelEfficiency from './tools/FuelEfficiency';
import DiscountCalculator from './tools/DiscountCalculator';
import SalesTaxCalc from './tools/SalesTaxCalc';
import BSACalculator from './tools/BSACalculator';
import IdealWeightCalc from './tools/IdealWeightCalc';
import PregnancyDueCalc from './tools/PregnancyDueCalc';
import PetAgeCalc from './tools/PetAgeCalc';
import ZodiacSign from './tools/ZodiacSign';
import FortuneTeller from './tools/FortuneTeller';
import MimeTypeCheck from './tools/MimeTypeCheck';
import HTTPStatusCodes from './tools/HTTPStatusCodes';
import RegexTester from './tools/RegexTester';
import MinifyCSS from './tools/MinifyCSS';
import MinifyJS from './tools/MinifyJS';
import StringLength from './tools/StringLength';
import RemoveWhitespace from './tools/RemoveWhitespace';
import AlphaCheck from './tools/AlphaCheck';
import CountdownDays from './tools/CountdownDays';
import UnixTimestamp from './tools/UnixTimestamp';
import TimeToSeconds from './tools/TimeToSeconds';
import SecondsToTime from './tools/SecondsToTime';
import MorseDecoder from './tools/MorseDecoder';
import Base32Cipher from './tools/Base32Cipher';
import Rot13Cipher from './tools/Rot13Cipher';
import XORCipher from './tools/XORCipher';
import SimplePoll from './tools/SimplePoll';
import ReactionTimer from './tools/ReactionTimer';

// Import Tool Components (101-150)
import SpaceSeparator from './tools/SpaceSeparator';
import TabToSpace from './tools/TabToSpace';
import NewLinePurge from './tools/NewLinePurge';
import SentenceCase from './tools/SentenceCase';
import TitleCaseTool from './tools/TitleCaseTool';
import TextTrimmer from './tools/TextTrimmer';
import WordFilter from './tools/WordFilter';
import ROT47Cipher from './tools/ROT47Cipher';
import SHA256Sync from './tools/SHA256Sync';
import MD5Sync from './tools/MD5Sync';
import ForceConverter from './tools/ForceConverter';
import EnergyConverter from './tools/EnergyConverter';
import PowerConverter from './tools/PowerConverter';
import DensityConverter from './tools/DensityConverter';
import ViscosityConverter from './tools/ViscosityConverter';
import AngleConverter from './tools/AngleConverter';
import DataStorageConverter from './tools/DataStorageConverter';
import DataRateConverter from './tools/DataRateConverter';
import IlluminanceConverter from './tools/IlluminanceConverter';
import RadiationConverter from './tools/RadiationConverter';
import WaistHipRatio from './tools/WaistHipRatio';
import CalorieDeficit from './tools/CalorieDeficit';
import MacroCalculator from './tools/MacroCalculator';
import ProteinIntake from './tools/ProteinIntake';
import BodyDensity from './tools/BodyDensity';
import PregnancyStage from './tools/PregnancyStage';
import ChildBMI from './tools/ChildBMI';
import HeartRateZone from './tools/HeartRateZone';
import SleepCycle from './tools/SleepCycle';
import SmokingCost from './tools/SmokingCost';
import TaxBracket from './tools/TaxBracket';
import NetWorthCalc from './tools/NetWorthCalc';
import InflationCalc from './tools/InflationCalc';
import ROICalculator from './tools/ROICalculator';
import CompoundGrowth from './tools/CompoundGrowth';
import VATCalculator from './tools/VATCalculator';
import BudgetPlanner from './tools/BudgetPlanner';
import PaybackPeriod from './tools/PaybackPeriod';
import StockProfit from './tools/StockProfit';
import DividendYield from './tools/DividendYield';
import CoinPredictor from './tools/CoinPredictor';
import MissionTimerTool from './tools/MissionTimerTool';
import SignalScrambler from './tools/SignalScrambler';
import GridReference from './tools/GridReference';
import BearingCalc from './tools/BearingCalc';
import SlopeCalculator from './tools/SlopeCalculator';
import CircleAreaTool from './tools/CircleAreaTool';
import SphereVolume from './tools/SphereVolume';
import TriangleArea from './tools/TriangleArea';
import Magic8Ball from './tools/Magic8Ball';

// Import Tool Components (151-200)
import JSONMinifier from './tools/JSONMinifier';
import XMLMinifier from './tools/XMLMinifier';
import SQLFormatter from './tools/SQLFormatter';
import CSSFormatter from './tools/CSSFormatter';
import JSFormatter from './tools/JSFormatter';
import HTMLFormatter from './tools/HTMLFormatter';
import Base32Decoder from './tools/Base32Decoder';
import Base64Decoder from './tools/Base64Decoder';
import HexDecoder from './tools/HexDecoder';
import BinaryDecoder from './tools/BinaryDecoder';
import LuminousFlux from './tools/LuminousFlux';
import MagneticField from './tools/MagneticField';
import ElectricCharge from './tools/ElectricCharge';
import CapacitanceSync from './tools/CapacitanceSync';
import InductanceSync from './tools/InductanceSync';
import ResistanceSync from './tools/ResistanceSync';
import FrequencySync from './tools/FrequencySync';
import SoundIntensity from './tools/SoundIntensity';
import ThermalConduct from './tools/ThermalConduct';
import MolarMass from './tools/MolarMass';
import BodySurfaceArea from './tools/BodySurfaceArea';
import LeanBodyMass from './tools/LeanBodyMass';
import HealthyWeight from './tools/HealthyWeight';
import CalorieActivities from './tools/CalorieActivities';
import PaceCalculator from './tools/PaceCalculator';
import OneRepMax from './tools/OneRepMax';
import WilksScore from './tools/WilksScore';
import ProteinNeeds from './tools/ProteinNeeds';
import WaterNeeds from './tools/WaterNeeds';
import VitaminDSync from './tools/VitaminDSync';
import WordWrapTool from './tools/WordWrapTool';
import TextJustify from './tools/TextJustify';
import LetterCounter from './tools/LetterCounter';
import SentenceCounter from './tools/SentenceCounter';
import ParagraphCounter from './tools/ParagraphCounter';
import ReadingTime from './tools/ReadingTime';
import SpeakingTime from './tools/SpeakingTime';
import DuplicateFinder from './tools/DuplicateFinder';
import TextDiffSimple from './tools/TextDiffSimple';
import TextJoiner from './tools/TextJoiner';
import DailyQuote from './tools/DailyQuote';
import FactProbe from './tools/FactProbe';
import RiddleProbe from './tools/RiddleProbe';
import NumberSpirit from './tools/NumberSpirit';
import ColorSpirit from './tools/ColorSpirit';
import PasswordStrengthAdvanced from './tools/PasswordStrengthAdvanced';
import SecretCaseTool from './tools/SecretCaseTool';
import SignalBuffer from './tools/SignalBuffer';
import GridMapperTool from './tools/GridMapperTool';
import TargetMarkerTool from './tools/TargetMarkerTool';
import ImageCompressor from './tools/ImageCompressor';

const ToolsDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const toolRegistry = [
    // 1-50
    { id: 'calc', route: 'calculator', title: 'Calculator', desc: 'Basic arithmetic.', icon: <CalcIcon size={20} />, category: 'Math' },
    { id: 'pass', route: 'password-generator', title: 'Password Generator', desc: 'Secure signature.', icon: <Lock size={20} />, category: 'Security' },
    { id: 'unit', route: 'unit-converter', title: 'Unit Converter', desc: 'Spatial metrics.', icon: <RefreshCw size={20} />, category: 'Productivity' },
    { id: 'text', route: 'text-converter', title: 'Text Converter', desc: 'Case transformation.', icon: <Type size={20} />, category: 'Text' },
    { id: 'bmi', route: 'bmi-calculator', title: 'BMI Calculator', desc: 'Health diag.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'bmr', route: 'bmr-calculator', title: 'BMR Calculator', desc: 'Metabolic metrics.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'fat', route: 'body-fat', title: 'Body Fat Calc', desc: 'Lipid analysis.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'bmii', route: 'bmi-imperial', title: 'BMI (Imperial)', desc: 'Standard analysis.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'color', route: 'color-palette', title: 'Color Palette', desc: 'Aesthetic schemes.', icon: <Palette size={20} />, category: 'Design' },
    { id: 'shades', route: 'color-shades', title: 'Color Shades', desc: 'Chromatic sync.', icon: <Palette size={20} />, category: 'Design' },
    { id: 'stop', route: 'stopwatch', title: 'Stopwatch', desc: 'Event tracking.', icon: <Clock size={20} />, category: 'Temporal' },
    { id: 'lap', route: 'lap-timer', title: 'Lap Timer', desc: 'Multi-sync timer.', icon: <Flag size={20} />, category: 'Temporal' },
    { id: 'pomo', route: 'pomodoro', title: 'Pomodoro Timer', desc: 'Optimized cycles.', icon: <Timer size={20} />, category: 'Temporal' },
    { id: 'qr', route: 'qr-generator', title: 'QR Generator', desc: 'Instant signal maps.', icon: <QrCode size={20} />, category: 'Signals' },
    { id: 'nums', route: 'number-operations', title: 'Number Operations', desc: 'Algorithmic math.', icon: <Hash size={20} />, category: 'Math' },
    { id: 'age', route: 'age-calculator', title: 'Age Calculator', desc: 'Chrono diag.', icon: <Calendar size={20} />, category: 'Personal' },
    { id: 'count', route: 'countdown', title: 'Countdown', desc: 'Depletion module.', icon: <Timer size={20} />, category: 'Temporal' },
    { id: 'curr', route: 'currency', title: 'Currency', desc: 'Global fiscal sync.', icon: <DollarSign size={20} />, category: 'Finance' },
    { id: 'perc', route: 'percentage', title: 'Percentage', desc: 'Proportion logic.', icon: <Percent size={20} />, category: 'Math' },
    { id: 'md', route: 'markdown', title: 'Markdown Preview', desc: 'Live formatting.', icon: <Layout size={20} />, category: 'Dev' },
    { id: 'json', route: 'json-formatter', title: 'JSON Formatter', desc: 'Structural visual.', icon: <Brackets size={20} />, category: 'Dev' },
    { id: 'b64', route: 'base64', title: 'Base64 Cipher', desc: 'Data encoding.', icon: <Shield size={20} />, category: 'Security' },
    { id: 'url', route: 'url-encoder', title: 'URL Encoder', desc: 'Safe parameter.', icon: <Link size={20} />, category: 'Dev' },
    { id: 'lorem', route: 'lorem-ipsum', title: 'Lorem Ipsum', desc: 'Placeholder gen.', icon: <FileText size={20} />, category: 'Text' },
    { id: 'word', route: 'word-counter', title: 'Word Counter', desc: 'Text statistics.', icon: <Type size={20} />, category: 'Text' },
    { id: 'morse', route: 'morse-code', title: 'Morse Code', desc: 'Signal protocols.', icon: <Radio size={20} />, category: 'Signals' },
    { id: 'bin', route: 'binary', title: 'Binary Converter', desc: 'Logic signatures.', icon: <Binary size={20} />, category: 'Math' },
    { id: 'h2r', route: 'hex-rgb', title: 'Hex to RGB', desc: 'Spectral sync.', icon: <Palette size={20} />, category: 'Design' },
    { id: 'r2h', route: 'rgb-hex', title: 'RGB to Hex', desc: 'Spectral sync.', icon: <Palette size={20} />, category: 'Design' },
    { id: 'aspect', route: 'aspect-ratio', title: 'AspectRatio', desc: 'Spatial metrics.', icon: <Maximize size={20} />, category: 'Design' },
    { id: 'zone', route: 'timezone', title: 'Timezone Conv', desc: 'Universal temporal.', icon: <Globe size={20} />, category: 'Temporal' },
    { id: 'flip', route: 'coin-flip', title: 'Coin Flipper', desc: 'Prob extraction.', icon: <Circle size={20} />, category: 'Tactical' },
    { id: 'dice', route: 'dice-roll', title: 'Dice Roller', desc: 'Stochastic gen.', icon: <Box size={20} />, category: 'Tactical' },
    { id: 'rand', route: 'random-num', title: 'Random Num', desc: 'Arbitrary math.', icon: <Hash size={20} />, category: 'Math' },
    { id: 'plan', route: 'planner', title: 'Daily Planner', desc: 'Objective sync.', icon: <ListTodo size={20} />, category: 'Productivity' },
    { id: 'note', route: 'notes', title: 'Quick Notes', desc: 'Data persistence.', icon: <StickyNote size={20} />, category: 'Productivity' },
    { id: 'exp', route: 'expenses', title: 'Expense Tracker', desc: 'Fiscal aggregation.', icon: <Wallet size={20} />, category: 'Finance' },
    { id: 'tip', route: 'tip-calc', title: 'Tip Calculator', desc: 'Fiscal partitioning.', icon: <CreditCard size={20} />, category: 'Finance' },
    { id: 'loan', route: 'loan-calc', title: 'Loan Calc', desc: 'EMI diagnostics.', icon: <Home size={20} />, category: 'Finance' },
    { id: 'save', route: 'savings-calc', title: 'Savings Calc', desc: 'Compound yield.', icon: <TrendingUp size={20} />, category: 'Finance' },
    { id: 'dated', route: 'date-diff', title: 'Date Diff', desc: 'Chrono sep.', icon: <CalendarDays size={20} />, category: 'Temporal' },
    { id: 'temp', route: 'temperature', title: 'Temperature', desc: 'Thermal conv.', icon: <Thermometer size={20} />, category: 'Environment' },
    { id: 'speed', route: 'speed-conv', title: 'Speed Conv', desc: 'Velocity protocol.', icon: <Zap size={20} />, category: 'Tactical' },
    { id: 'water', route: 'water-intake', title: 'Water Intake', desc: 'Hydration sync.', icon: <Droplet size={20} />, category: 'Health' },
    { id: 'gpa', route: 'gpa-calc', title: 'GPA Calculator', desc: 'Academic analysis.', icon: <GraduationCap size={20} />, category: 'Academic' },
    { id: 'burn', route: 'calorie-burner', title: 'Calorie Burner', desc: 'Metabolic sync.', icon: <Zap size={20} />, category: 'Health' },
    { id: 'strength', route: 'pass-strength', title: 'Strength Test', desc: 'Entropy diag.', icon: <ShieldAlert size={20} />, category: 'Security' },
    { id: 'tts', route: 'text-to-speech', title: 'Voice Synth', desc: 'Audio broadcast.', icon: <Volume2 size={20} />, category: 'Audio' },
    { id: 'stt', route: 'speech-to-text', title: 'Signal Decoder', desc: 'Speech extraction.', icon: <Mic size={20} />, category: 'Audio' },
    { id: 'uuid', route: 'uuid-gen', title: 'UUID Generator', desc: 'Entropy sig.', icon: <Key size={20} />, category: 'Dev' },
    
    // 51-100
    { id: 'ext', route: 'entity-encoder', title: 'Entity Encoder', desc: 'Web data mapping.', icon: <Code size={20} />, category: 'Dev' },
    { id: 'c2j', route: 'csv-to-json', title: 'CSV to JSON', desc: 'Structural trans.', icon: <FileCode size={20} />, category: 'Dev' },
    { id: 'j2c', route: 'json-to-csv', title: 'JSON to CSV', desc: 'Sig flattening.', icon: <FileJson size={20} />, category: 'Dev' },
    { id: 'sort', route: 'list-sorter', title: 'List Sorter', desc: 'Alphabetical sync.', icon: <SortAsc size={20} />, category: 'Productivity' },
    { id: 'rev', route: 'reverse-text', title: 'Inversion Mod', desc: 'Mirror scan.', icon: <RefreshCw size={20} />, category: 'Text' },
    { id: 'snake', route: 'snake-case', title: 'Snake Case', desc: 'Logic protocols.', icon: <Type size={20} />, category: 'Text' },
    { id: 'camel', route: 'camel-case', title: 'Camel Case', desc: 'Logic protocols.', icon: <Type size={20} />, category: 'Text' },
    { id: 'kebab', route: 'kebab-case', title: 'Kebab Case', desc: 'Logic protocols.', icon: <Type size={20} />, category: 'Text' },
    { id: 'purge', route: 'duplicate-purge', title: 'Duplicate Purge', desc: 'Decon module.', icon: <Copy size={20} />, category: 'Productivity' },
    { id: 'patch', route: 'find-replace', title: 'String Patcher', desc: 'Targeted repair.', icon: <Search size={20} />, category: 'Text' },
    { id: 'mdays', route: 'month-days', title: 'Month Days', desc: 'Day-count sync.', icon: <CalendarDays size={20} />, category: 'Temporal' },
    { id: 'leap', route: 'leap-year', title: 'Leap Year', desc: 'Gregorian diag.', icon: <Calendar size={20} />, category: 'Temporal' },
    { id: 'week', route: 'week-number', title: 'Week Number', desc: 'Chrono index.', icon: <CalendarDays size={20} />, category: 'Temporal' },
    { id: 'roman', route: 'roman-numerals', title: 'Roman Symbols', desc: 'Magnitude mapping.', icon: <Type size={20} />, category: 'Math' },
    { id: 'w2n', route: 'word-numbers', title: 'Word Numbers', desc: 'Linguistic sync.', icon: <Type size={20} />, category: 'Math' },
    { id: 'metro', route: 'metronome', title: 'Metronome', desc: 'Temporal pulse.', icon: <Music size={20} />, category: 'Audio' },
    { id: 'grat', route: 'gratitude-log', title: 'Gratitude Log', desc: 'Objective sync.', icon: <Heart size={20} />, category: 'Personal' },
    { id: 'pulse', route: 'habit-pulse', title: 'Habit Pulse', desc: 'Behavior sync.', icon: <Check size={20} />, category: 'Personal' },
    { id: 'sketch', route: 'sketch-pad', title: 'Sketch Pad', desc: 'Spatial visualization.', icon: <Edit3 size={20} />, category: 'Design' },
    { id: 'vol', route: 'volume-conv', title: 'Volume Conv', desc: 'Fluid magnitude.', icon: <Container size={20} />, category: 'Science' },
    { id: 'press', route: 'pressure', title: 'Pressure Conv', desc: 'Bar/Pascal sync.', icon: <Gauge size={20} />, category: 'Science' },
    { id: 'torque', route: 'torque', title: 'Torque Conv', desc: 'Rotational sync.', icon: <Hammer size={20} />, category: 'Science' },
    { id: 'area', route: 'area-calc', title: 'Area Calc', desc: 'Spatial metrics.', icon: <Maximize size={20} />, category: 'Math' },
    { id: 'fuel', route: 'fuel-efficiency', title: 'Fuel Efficiency', desc: 'Consumption sync.', icon: <Fuel size={20} />, category: 'Science' },
    { id: 'disc', route: 'discount', title: 'Discount Calc', desc: 'Fiscal diag.', icon: <Tag size={20} />, category: 'Finance' },
    { id: 'tax', route: 'sales-tax', title: 'Sales Tax', desc: 'Taxation protocol.', icon: <DollarSign size={20} />, category: 'Finance' },
    { id: 'bsa', route: 'surface-area', title: 'Surface Area', desc: 'Epidermal metrics.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'ideal', route: 'ideal-weight', title: 'Ideal Weight', desc: 'Optimal mass diag.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'due', route: 'due-date', title: 'Due Date', desc: 'Gestational sync.', icon: <Baby size={20} />, category: 'Health' },
    { id: 'pet', route: 'pet-age', title: 'Pet Age', desc: 'Lifespan sync.', icon: <Dog size={20} />, category: 'Personal' },
    { id: 'zod', route: 'zodiac', title: 'Zodiac Sign', desc: 'Celestial sync.', icon: <Star size={20} />, category: 'Personal' },
    { id: 'fort', route: 'fortune', title: 'Fortune Probe', desc: 'Signal extraction.', icon: <HelpCircle size={20} />, category: 'Tactical' },
    { id: 'mime', route: 'mime-type', title: 'MIME Analyzer', desc: 'Protocol mapping.', icon: <FileCode size={20} />, category: 'Dev' },
    { id: 'http', route: 'http-status', title: 'HTTP Status', desc: 'Protocol mapping.', icon: <Globe size={20} />, category: 'Dev' },
    { id: 'regex', route: 'regex-tester', title: 'Regex Tester', desc: 'Pattern diagnostic.', icon: <Terminal size={20} />, category: 'Dev' },
    { id: 'minc', route: 'minify-css', title: 'CSS Minifier', desc: 'Visual compression.', icon: <Layout size={20} />, category: 'Dev' },
    { id: 'minj', route: 'minify-js', title: 'JS Minifier', desc: 'Logic compression.', icon: <Code size={20} />, category: 'Dev' },
    { id: 'slen', route: 'string-length', title: 'String Length', desc: 'Character diag.', icon: <Type size={20} />, category: 'Text' },
    { id: 'spurge', route: 'space-purge', title: 'Space Purge', desc: 'Whitespace decon.', icon: <Eraser size={20} />, category: 'Text' },
    { id: 'atest', route: 'alpha-test', title: 'Alpha Test', desc: 'Validation module.', icon: <ShieldCheck size={20} />, category: 'Text' },
    { id: 'dcount', route: 'day-countdown', title: 'Day Countdown', desc: 'Target marker sync.', icon: <CalendarDays size={20} />, category: 'Temporal' },
    { id: 'uclock', route: 'unix-clock', title: 'Unix Clock', desc: 'Epoch tracking.', icon: <Clock size={20} />, category: 'Temporal' },
    { id: 't2s_sec', route: 'time-to-sec', title: 'Time to Sec', desc: 'Magnitude sync.', icon: <Clock size={20} />, category: 'Temporal' },
    { id: 's2t', route: 'sec-to-time', title: 'Sec to Time', desc: 'Magnitude sync.', icon: <Clock size={20} />, category: 'Temporal' },
    { id: 'mdec', route: 'morse-decoder', title: 'Morse Decoder', desc: 'Signal translation.', icon: <Radio size={20} />, category: 'Signals' },
    { id: 'b32', route: 'base32', title: 'Base32 Sync', desc: 'Protocol encoding.', icon: <Shield size={20} />, category: 'Security' },
    { id: 'rot', route: 'rot13', title: 'Rot13 Cifer', desc: 'Obfuscation mod.', icon: <Shield size={20} />, category: 'Security' },
    { id: 'xor', route: 'xor-proto', title: 'XOR Protocol', desc: 'Encryption module.', icon: <Shield size={20} />, category: 'Security' },
    { id: 'poll', route: 'tactical-poll', title: 'Tactical Poll', desc: 'Consensus sync.', icon: <Circle size={20} />, category: 'Tactical' },
    { id: 'react', route: 'reaction-test', title: 'Reaction Test', desc: 'Readiness test.', icon: <Zap size={20} />, category: 'Fun' },
    
    // 101-150
    { id: 'ssep', route: 'space-sep', title: 'Space Separator', desc: 'Vertical data sync.', icon: <Type size={20} />, category: 'Text' },
    { id: 't2s_tab', route: 'tab-space', title: 'Tab to Space', desc: 'Logic normalization.', icon: <Type size={20} />, category: 'Text' },
    { id: 'lpur', route: 'line-purge', title: 'Line Purge', desc: 'Decon module.', icon: <Eraser size={20} />, category: 'Text' },
    { id: 'scase', route: 'sentence-case', title: 'Sentence Case', desc: 'Linguistic sync.', icon: <Type size={20} />, category: 'Text' },
    { id: 'tcase', route: 'title-case', title: 'Title Case', desc: 'Linguistic sync.', icon: <Type size={20} />, category: 'Text' },
    { id: 'ttrim', route: 'text-trim', title: 'Text Trimmer', desc: 'Surgical decontamination.', icon: <Scissors size={20} />, category: 'Text' },
    { id: 'wfilt', route: 'word-filter', title: 'Word Filter', desc: 'Token sanitation.', icon: <Filter size={20} />, category: 'Text' },
    { id: 'r47', route: 'rot47', title: 'ROT47 Protocol', desc: 'Obfuscation module.', icon: <Shield size={20} />, category: 'Security' },
    { id: 's256', route: 'sha256', title: 'SHA256 Sync', desc: 'Integrity protocol.', icon: <ShieldCheck size={20} />, category: 'Security' },
    { id: 'm5', route: 'md5', title: 'MD5 Sync', desc: 'Checksum protocol.', icon: <ShieldCheck size={20} />, category: 'Security' },
    { id: 'fsync', route: 'force-sync', title: 'Force Sync', desc: 'Kinetic magnitude sync.', icon: <Gauge size={20} />, category: 'Science' },
    { id: 'esync', route: 'energy-sync', title: 'Energy Sync', desc: 'Thermodynamic sync.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'psync', route: 'power-sync', title: 'Power Sync', desc: 'Work-rate sync.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'dsync', route: 'density-sync', title: 'Density Sync', desc: 'Volumetric mass sync.', icon: <Box size={20} />, category: 'Science' },
    { id: 'vsync', route: 'viscosity-sync', title: 'Viscosity Sync', desc: 'Fluid resistance sync.', icon: <Droplet size={20} />, category: 'Science' },
    { id: 'async', route: 'angle-sync', title: 'Angle Sync', desc: 'Rotational sync.', icon: <Maximize size={20} />, category: 'Science' },
    { id: 'ssync', route: 'storage-sync', title: 'Storage Sync', desc: 'Binary magnitude sync.', icon: <Database size={20} />, category: 'Science' },
    { id: 'nsync', route: 'network-sync', title: 'Network Sync', desc: 'Data rate sync.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'lsync', route: 'light-sync', title: 'Light Sync', desc: 'Illuminance sync.', icon: <Sun size={20} />, category: 'Science' },
    { id: 'rsync', route: 'radiation-sync', title: 'Radiation Sync', desc: 'Dosimetric sync.', icon: <ShieldAlert size={20} />, category: 'Science' },
    { id: 'whr', route: 'waist-hip', title: 'Waist-Hip Ratio', desc: 'Metabolic marker.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'cdef', route: 'calorie-deficit', title: 'Calorie Deficit', desc: 'Net energy sync.', icon: <Flame size={20} />, category: 'Health' },
    { id: 'msync', route: 'macro-sync', title: 'Macro Sync', desc: 'Nutrient partitioning.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'prosync', route: 'protein-sync', title: 'Protein Sync', desc: 'Readiness load.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'bdensity', route: 'body-density', title: 'Body Density', desc: 'Physiological diag.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'gstage', route: 'gestation-stage', title: 'Gestation Stage', desc: 'Chronological marker.', icon: <Baby size={20} />, category: 'Health' },
    { id: 'cbmi', route: 'child-bmi', title: 'Child BMI Sync', desc: 'Developmental marker.', icon: <Baby size={20} />, category: 'Health' },
    { id: 'hzones', route: 'heart-zones', title: 'Heart Zones', desc: 'Intensity sync.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'scycle', route: 'sleep-cycle', title: 'Sleep Cycle', desc: 'Recovery sync.', icon: <Clock size={20} />, category: 'Health' },
    { id: 'tcost', route: 'toxin-cost', title: 'Toxin Cost', desc: 'Fiscal depletion.', icon: <DollarSign size={20} />, category: 'Health' },
    { id: 'tbrack', route: 'tax-bracket', title: 'Tax Bracket', desc: 'Fiscal levy sync.', icon: <DollarSign size={20} />, category: 'Finance' },
    { id: 'nworth', route: 'net-worth', title: 'Net Worth', desc: 'Global valuation.', icon: <Wallet size={20} />, category: 'Finance' },
    { id: 'isync', route: 'inflation-sync', title: 'Inflation Sync', desc: 'Value projection.', icon: <TrendingUp size={20} />, category: 'Finance' },
    { id: 'roisync', route: 'roi-sync', title: 'ROI Sync', desc: 'Yield diagnostic.', icon: <TrendingUp size={20} />, category: 'Finance' },
    { id: 'csync', route: 'compound-sync', title: 'Compound Sync', desc: 'Capital projection.', icon: <TrendingUp size={20} />, category: 'Finance' },
    { id: 'vsyncf', route: 'vat-sync', title: 'VAT Sync', desc: 'Transaction diag.', icon: <Percent size={20} />, category: 'Finance' },
    { id: 'bplan', route: 'budget-planner', title: 'Budget Planner', desc: 'Operational surplus.', icon: <ListTodo size={20} />, category: 'Finance' },
    { id: 'psyncf', route: 'payback-sync', title: 'Payback Sync', desc: 'Recovery magnitude.', icon: <Timer size={20} />, category: 'Finance' },
    { id: 'sprofit', route: 'stock-profit', title: 'Stock Profit', desc: 'Equity surplus.', icon: <TrendingUp size={20} />, category: 'Finance' },
    { id: 'dyield', route: 'dividend-yield', title: 'Dividend Yield', desc: 'Passive yield.', icon: <TrendingUp size={20} />, category: 'Finance' },
    { id: 'cpred', route: 'coin-predictor', title: 'Coin Predictor', desc: 'Outcome extraction.', icon: <Circle size={20} />, category: 'Tactical' },
    { id: 'mtimer', route: 'mission-timer', title: 'Mission Timer', desc: 'Operational sync.', icon: <Timer size={20} />, category: 'Tactical' },
    { id: 'sscram', route: 'signal-scrambler', title: 'Signal Scrambler', desc: 'Obfuscation module.', icon: <Radio size={20} />, category: 'Tactical' },
    { id: 'gref', route: 'grid-reference', title: 'Grid Reference', desc: 'Mission marker.', icon: <Map size={20} />, category: 'Tactical' },
    { id: 'bsync', route: 'bearing-sync', title: 'Bearing Sync', desc: 'Navigational sync.', icon: <Compass size={20} />, category: 'Tactical' },
    { id: 'tarea', route: 'triangle-area', title: 'Triangle Area', desc: 'Triangular sync.', icon: <Triangle size={20} />, category: 'Math' },
    { id: 'sprobe', route: 'stochastic-probe', title: 'Stochastic Probe', desc: 'Signal consultation.', icon: <HelpCircle size={20} />, category: 'Fun' },
    
    // 151-200
    { id: 'jmin', route: 'json-minifier', title: 'JSON Minifier', desc: 'Data compression.', icon: <Brackets size={20} />, category: 'Dev' },
    { id: 'xmlmin', route: 'xml-minifier', title: 'XML Minifier', desc: 'Tag compression.', icon: <Code size={20} />, category: 'Dev' },
    { id: 'sqlf', route: 'sql-formatter', title: 'SQL Formatter', desc: 'Query normalization.', icon: <Database size={20} />, category: 'Dev' },
    { id: 'cssf', route: 'css-formatter', title: 'CSS Formatter', desc: 'Style normalization.', icon: <Layout size={20} />, category: 'Dev' },
    { id: 'jsf', route: 'js-formatter', title: 'JS Formatter', desc: 'Logic normalization.', icon: <Code size={20} />, category: 'Dev' },
    { id: 'htmlf', route: 'html-formatter', title: 'HTML Formatter', desc: 'Tree normalization.', icon: <Layout size={20} />, category: 'Dev' },
    { id: 'b32d', route: 'base32-decoder', title: 'Base32 Decoder', desc: 'Protocol extraction.', icon: <Shield size={20} />, category: 'Dev' },
    { id: 'b64d', route: 'base64-decoder', title: 'Base64 Decoder', desc: 'Data decryption.', icon: <Shield size={20} />, category: 'Dev' },
    { id: 'hexd', route: 'hex-decoder', title: 'Hex Decoder', desc: 'Signal extraction.', icon: <Hash size={20} />, category: 'Dev' },
    { id: 'bind', route: 'binary-decoder', title: 'Binary Decoder', desc: 'Bit-stream extraction.', icon: <Binary size={20} />, category: 'Dev' },
    { id: 'lflux', route: 'luminous-flux', title: 'Luminous Sync', desc: 'Light intensity.', icon: <Sun size={20} />, category: 'Science' },
    { id: 'mfield', route: 'magnetic-field', title: 'Magnetic Sync', desc: 'Induction magnitude.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'echarge', route: 'electric-charge', title: 'Charge Sync', desc: 'Electromagnetic sync.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'csyncs', route: 'capacitance-sync', title: 'Capacitance Sync', desc: 'Storage magnitude.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'isyncs', route: 'inductance-sync', title: 'Inductance Sync', desc: 'Flux magnitude.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'rsyncs', route: 'resistance-sync', title: 'Resistance Sync', desc: 'Opposition magnitude.', icon: <Zap size={20} />, category: 'Science' },
    { id: 'fsyncs', route: 'frequency-sync', title: 'Frequency Sync', desc: 'Cycle magnitude.', icon: <Radio size={20} />, category: 'Science' },
    { id: 'sintensity', route: 'sound-intensity', title: 'Sound Sync', desc: 'Acoustic magnitude.', icon: <Volume2 size={20} />, category: 'Science' },
    { id: 'tconduct', route: 'thermal-conduct', title: 'Thermal Sync', desc: 'Thermodynamic sync.', icon: <Thermometer size={20} />, category: 'Science' },
    { id: 'mmass', route: 'molar-mass', title: 'Molar Sync', desc: 'Molecular magnitude.', icon: <Box size={20} />, category: 'Science' },
    { id: 'bsarea', route: 'body-surface', title: 'Epidermal Sync', desc: 'Surface magnitude.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'lbmass', route: 'lean-body', title: 'Lean Sync', desc: 'Non-adipose sync.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'hweight', route: 'healthy-weight', title: 'Target Mass', desc: 'Mission mass diag.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'cactivities', route: 'calorie-activities', title: 'Energy Depletion', desc: 'Metabolic load.', icon: <Zap size={20} />, category: 'Health' },
    { id: 'pcalc', route: 'pace-calculator', title: 'Pace Sync', desc: 'Velocity protocol.', icon: <Timer size={20} />, category: 'Health' },
    { id: 'ormax', route: 'one-rep-max', title: 'One-Rep Max', desc: 'Strength magnitude.', icon: <Zap size={20} />, category: 'Health' },
    { id: 'wscore', route: 'wilks-score', title: 'Wilks Sync', desc: 'Relative power.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'pneeds', route: 'protein-needs', title: 'Protein Needs', desc: 'Readiness load.', icon: <Activity size={20} />, category: 'Health' },
    { id: 'wneeds', route: 'water-needs', title: 'Hydration Sync', desc: 'Fluid replenishment.', icon: <Droplet size={20} />, category: 'Health' },
    { id: 'dsyncs', route: 'vitamin-d', title: 'Solar Sync', desc: 'Biosynthesis yield.', icon: <Sun size={20} />, category: 'Health' },
    { id: 'wwrap', route: 'word-wrap', title: 'Word Wrap Sync', desc: 'Structural constraints.', icon: <Type size={20} />, category: 'Text' },
    { id: 'tjust', route: 'text-justify', title: 'Text Justify', desc: 'Block alignment.', icon: <Type size={20} />, category: 'Text' },
    { id: 'lcount', route: 'letter-count', title: 'Letter Count', desc: 'Alphabetic magnitude.', icon: <Type size={20} />, category: 'Text' },
    { id: 'scount', route: 'sentence-count', title: 'Sentence Count', desc: 'Linguistic termination.', icon: <Type size={20} />, category: 'Text' },
    { id: 'pcount', route: 'paragraph-count', title: 'Paragraph Count', desc: 'Structural block.', icon: <ListIcon size={20} />, category: 'Text' },
    { id: 'rtime', route: 'reading-time', title: 'Reading Time', desc: 'Cognitive window.', icon: <Clock size={20} />, category: 'Text' },
    { id: 'stime', route: 'speaking-time', title: 'Speaking Time', desc: 'Verbal broadcast.', icon: <Mic size={20} />, category: 'Text' },
    { id: 'dfind', route: 'duplicate-probe', title: 'Duplicate Probe', desc: 'Redundant identification.', icon: <Search size={20} />, category: 'Text' },
    { id: 'sdiff', route: 'signal-diff', title: 'Signal Diff', desc: 'Binary variance.', icon: <Type size={20} />, category: 'Text' },
    { id: 'tjoin', route: 'text-joiner', title: 'Signal Joiner', desc: 'Aggregation protocol.', icon: <Link size={20} />, category: 'Text' },
    { id: 'dquote', route: 'daily-quote', title: 'Mission Quote', desc: 'Psychological sync.', icon: <StickyNote size={20} />, category: 'Fun' },
    { id: 'fprobe', route: 'fact-probe', title: 'Fact Probe', desc: 'Intelligence gathering.', icon: <HelpCircle size={20} />, category: 'Fun' },
    { id: 'rprobe', route: 'riddle-probe', title: 'Riddle Probe', desc: 'Cognitive elasticity.', icon: <HelpCircle size={20} />, category: 'Fun' },
    { id: 'nspirit', route: 'number-spirit', title: 'Number Spirit', desc: 'Stochastic magnitude.', icon: <Hash size={20} />, category: 'Fun' },
    { id: 'cspirit', route: 'color-spirit', title: 'Color Spirit', desc: 'Spectrum extraction.', icon: <Palette size={20} />, category: 'Fun' },
    { id: 'pstr2', route: 'entropy-diag', title: 'Entropy Diagnostic', desc: 'Security magnitude.', icon: <ShieldAlert size={20} />, category: 'Security' },
    { id: 'scase2', route: 'secret-case', title: 'Secret Case', desc: 'Masking protocol.', icon: <Lock size={20} />, category: 'Security' },
    { id: 'sbuffer', route: 'signal-buffer', title: 'Signal Buffer', desc: 'Throughput sync.', icon: <Radio size={20} />, category: 'Tactical' },
    { id: 'gmapper', route: 'grid-mapper', title: 'Grid Mapper', desc: 'Cartographic sync.', icon: <Map size={20} />, category: 'Tactical' },
    { id: 'tmarker', route: 'target-marker', title: 'Target Marker', desc: 'Objective identifier.', icon: <Target size={20} />, category: 'Tactical' },
    { id: 'imgcomp', route: 'image-compressor', title: 'Image Compressor', desc: 'Tactical data optimization.', icon: <Image size={20} />, category: 'Design' },
  ];

  const categories = useMemo(() => {
    return ['ALL', ...new Set(toolRegistry.map(t => t.category.toUpperCase()))].sort();
  }, []);

  const filteredTools = useMemo(() => {
    const filteredByTerm = toolRegistry.filter(t => 
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      t.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if(selectedCategory === 'ALL') return filteredByTerm;
    return filteredByTerm.filter(t => t.category.toUpperCase() === selectedCategory);
  }, [searchTerm, selectedCategory]);

  const groupedTools = useMemo(() => {
    const groups = {};
    filteredTools.forEach(t => {
      if(!groups[t.category]) groups[t.category] = [];
      groups[t.category].push(t);
    });
    return groups;
  }, [filteredTools]);

  return (
    <div className="tools-dashboard animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '10px' }}>
      <div className="glass-panel" style={{ padding: '30px', borderRadius: '25px', position: 'relative', overflow: 'hidden', background: 'rgba(255,51,51,0.06)' }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h1 style={{ color: '#fff', fontSize: '2.2rem', fontWeight: 900, marginBottom: '5px' }}>ULTRA <span style={{ color: 'var(--primary-red)' }}>TOOLS</span> <span style={{ fontSize: '1rem', opacity: 0.5 }}>v200</span></h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
             <div style={{ position: 'relative', maxWidth: '100%' }}>
                <Search size={18} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-red)' }} />
                <input 
                  type="text" 
                  placeholder="Intercept mission utility from 200-tool manifest..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: '50px', height: '50px', borderRadius: '15px', background: 'rgba(5,5,5,0.8)', fontSize: '0.95rem' }}
                />
             </div>
             <div style={{ display: 'flex', gap: '8px', alignItems: 'center', width: '100%' }}>
                <div style={{ color: 'var(--primary-red)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.7rem', fontWeight: 900, whiteSpace: 'nowrap' }}>
                   <Filter size={12} /> SECTORS:
                </div>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field"
                  style={{ height: '40px', borderRadius: '10px', fontSize: '0.8rem', textTransform: 'uppercase', cursor: 'pointer', maxWidth: '300px' }}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
             </div>
          </div>
        </div>
      </div>

      {Object.keys(groupedTools).sort().map(cat => (
        <div key={cat} style={{ marginBottom: '25px' }}>
           <h2 style={{ color: 'var(--primary-red)', fontSize: '0.9rem', fontWeight: 900, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '20px', height: '2px', background: 'var(--primary-red)' }}></span> {cat.toUpperCase()}
           </h2>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '10px' }}>
             {groupedTools[cat].map(tool => (
               <div key={tool.id} className="glass-panel tool-card-mini" onClick={() => navigate(tool.route)} style={{ 
                 padding: '10px 12px', borderRadius: '12px', cursor: 'pointer', border: '1px solid var(--glass-border)',
                 display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(15,15,15,0.9)', transition: 'all 0.2s'
               }}>
                  <div style={{ minWidth: '28px', height: '28px', borderRadius: '6px', background: 'rgba(255,51,51,0.08)', color: 'var(--primary-red)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     {tool.icon}
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <h3 style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 700, margin: 0, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{tool.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.55rem', margin: 0, opacity: 0.6, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{tool.desc}</p>
                  </div>
               </div>
             ))}
           </div>
        </div>
      ))}

      <style>{`
        .tool-card-mini:hover {
          background: rgba(255,51,51,0.04) !important;
          border-color: var(--primary-red) !important;
          transform: translateY(-1px);
        }
        .animate-fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

const Tools = () => {
  return (
    <div className="tools-container" style={{ maxWidth: '1500px', margin: '0 auto', paddingBottom: '100px', minHeight: '100vh', background: 'radial-gradient(circle at 50% -20%, rgba(255,51,51,0.04) 0%, #010101 70%)' }}>
       <Routes>
          <Route index element={<ToolsDashboard />} />
          {/* Tools 1-50 */}
          <Route path="calculator" element={<Calculator />} />
          <Route path="password-generator" element={<PasswordGenerator />} />
          <Route path="unit-converter" element={<UnitConverter />} />
          <Route path="text-converter" element={<TextConverter />} />
          <Route path="bmi-calculator" element={<BMICalculator />} />
          <Route path="color-palette" element={<ColorPalette />} />
          <Route path="stopwatch" element={<Stopwatch />} />
          <Route path="pomodoro" element={<Pomodoro />} />
          <Route path="qr-generator" element={<QRGenerator />} />
          <Route path="number-operations" element={<NumberOperations />} />
          <Route path="age-calculator" element={<AgeCalculator />} />
          <Route path="countdown" element={<CountdownTimer />} />
          <Route path="currency" element={<CurrencyConverter />} />
          <Route path="percentage" element={<PercentageCalculator />} />
          <Route path="markdown" element={<MarkdownPreviewer />} />
          <Route path="json-formatter" element={<JSONFormatter />} />
          <Route path="base64" element={<Base64Tool />} />
          <Route path="url-encoder" element={<URLEncoder />} />
          <Route path="lorem-ipsum" element={<LoremIpsum />} />
          <Route path="word-counter" element={<WordCounter />} />
          <Route path="morse-code" element={<MorseCode />} />
          <Route path="binary" element={<BinaryConverter />} />
          <Route path="hex-rgb" element={<HexToRGB />} />
          <Route path="rgb-hex" element={<RGBToHex />} />
          <Route path="bmr-calculator" element={<BMRCalculator />} />
          <Route path="body-fat" element={<BodyFatCalculator />} />
          <Route path="aspect-ratio" element={<AspectRatio />} />
          <Route path="timezone" element={<TimezoneConverter />} />
          <Route path="coin-flip" element={<CoinFlipper />} />
          <Route path="dice-roll" element={<DiceRoller />} />
          <Route path="random-num" element={<RandomNumGen />} />
          <Route path="planner" element={<DailyPlanner />} />
          <Route path="notes" element={<QuickNotes />} />
          <Route path="expenses" element={<ExpenseTracker />} />
          <Route path="tip-calc" element={<TipCalculator />} />
          <Route path="loan-calc" element={<LoanCalculator />} />
          <Route path="savings-calc" element={<SavingsCalculator />} />
          <Route path="date-diff" element={<DateDifference />} />
          <Route path="temperature" element={<TemperatureConverter />} />
          <Route path="speed-conv" element={<SpeedConverter />} />
          <Route path="gpa-calc" element={<GPACalculator />} />
          <Route path="water-intake" element={<WaterIntake />} />
          <Route path="calorie-burner" element={<CalorieBurner />} />
          <Route path="pass-strength" element={<PasswordStrength />} />
          <Route path="text-to-speech" element={<TextToSpeech />} />
          <Route path="speech-to-text" element={<SpeechToText />} />
          <Route path="uuid-gen" element={<UUIDGenerator />} />
          <Route path="entity-encoder" element={<HTMLEntityEncoder />} />
          <Route path="csv-to-json" element={<CSVToJSON />} />
          <Route path="json-to-csv" element={<JSONToCSV />} />
          {/* Tools 51-100 */}
          <Route path="list-sorter" element={<SortList />} />
          <Route path="reverse-text" element={<ReverseText />} />
          <Route path="snake-case" element={<SnakeCase />} />
          <Route path="camel-case" element={<CamelCase />} />
          <Route path="kebab-case" element={<KebabCase />} />
          <Route path="duplicate-purge" element={<RemoveDuplicates />} />
          <Route path="find-replace" element={<FindReplace />} />
          <Route path="lap-timer" element={<LapStopwatch />} />
          <Route path="month-days" element={<DaysInMonth />} />
          <Route path="leap-year" element={<LeapYearCheck />} />
          <Route path="week-number" element={<WeekNumber />} />
          <Route path="roman-numerals" element={<RomanNumerals />} />
          <Route path="word-numbers" element={<NumberToWords />} />
          <Route path="bmi-imperial" element={<BMIImperial />} />
          <Route path="metronome" element={<Metronome />} />
          <Route path="gratitude-log" element={<GratitudeJournal />} />
          <Route path="habit-pulse" element={<HabitTracker />} />
          <Route path="sketch-pad" element={<SimpleDraw />} />
          <Route path="color-shades" element={<ColorShades />} />
          <Route path="volume-conv" element={<VolumeConverter />} />
          <Route path="pressure" element={<PressureConverter />} />
          <Route path="torque" element={<TorqueConverter />} />
          <Route path="area-calc" element={<AreaCalculator />} />
          <Route path="fuel-efficiency" element={<FuelEfficiency />} />
          <Route path="discount" element={<DiscountCalculator />} />
          <Route path="sales-tax" element={<SalesTaxCalc />} />
          <Route path="surface-area" element={<BSACalculator />} />
          <Route path="ideal-weight" element={<IdealWeightCalc />} />
          <Route path="due-date" element={<PregnancyDueCalc />} />
          <Route path="pet-age" element={<PetAgeCalc />} />
          <Route path="zodiac" element={<ZodiacSign />} />
          <Route path="fortune" element={<FortuneTeller />} />
          <Route path="mime-type" element={<MimeTypeCheck />} />
          <Route path="http-status" element={<HTTPStatusCodes />} />
          <Route path="regex-tester" element={<RegexTester />} />
          <Route path="minify-css" element={<MinifyCSS />} />
          <Route path="minify-js" element={<MinifyJS />} />
          <Route path="string-length" element={<StringLength />} />
          <Route path="space-purge" element={<RemoveWhitespace />} />
          <Route path="alpha-test" element={<AlphaCheck />} />
          <Route path="day-countdown" element={<CountdownDays />} />
          <Route path="unix-clock" element={<UnixTimestamp />} />
          <Route path="time-to-sec" element={<TimeToSeconds />} />
          <Route path="sec-to-time" element={<SecondsToTime />} />
          <Route path="morse-decoder" element={<MorseDecoder />} />
          <Route path="base32" element={<Base32Cipher />} />
          <Route path="rot13" element={<Rot13Cipher />} />
          <Route path="xor-proto" element={<XORCipher />} />
          <Route path="tactical-poll" element={<SimplePoll />} />
          <Route path="reaction-test" element={<ReactionTimer />} />
          {/* Tools 101-150 */}
          <Route path="space-sep" element={<SpaceSeparator />} />
          <Route path="tab-space" element={<TabToSpace />} />
          <Route path="line-purge" element={<NewLinePurge />} />
          <Route path="sentence-case" element={<SentenceCase />} />
          <Route path="title-case" element={<TitleCaseTool />} />
          <Route path="text-trim" element={<TextTrimmer />} />
          <Route path="word-filter" element={<WordFilter />} />
          <Route path="rot47" element={<ROT47Cipher />} />
          <Route path="sha256" element={<SHA256Sync />} />
          <Route path="md5" element={<MD5Sync />} />
          <Route path="force-sync" element={<ForceConverter />} />
          <Route path="energy-sync" element={<EnergyConverter />} />
          <Route path="power-sync" element={<PowerConverter />} />
          <Route path="density-sync" element={<DensityConverter />} />
          <Route path="viscosity-sync" element={<ViscosityConverter />} />
          <Route path="angle-sync" element={<AngleConverter />} />
          <Route path="storage-sync" element={<DataStorageConverter />} />
          <Route path="network-sync" element={<DataRateConverter />} />
          <Route path="light-sync" element={<IlluminanceConverter />} />
          <Route path="radiation-sync" element={<RadiationConverter />} />
          <Route path="waist-hip" element={<WaistHipRatio />} />
          <Route path="calorie-deficit" element={<CalorieDeficit />} />
          <Route path="macro-sync" element={<MacroCalculator />} />
          <Route path="protein-sync" element={<ProteinIntake />} />
          <Route path="body-density" element={<BodyDensity />} />
          <Route path="gestation-stage" element={<PregnancyStage />} />
          <Route path="child-bmi" element={<ChildBMI />} />
          <Route path="heart-zones" element={<HeartRateZone />} />
          <Route path="sleep-cycle" element={<SleepCycle />} />
          <Route path="toxin-cost" element={<SmokingCost />} />
          <Route path="tax-bracket" element={<TaxBracket />} />
          <Route path="net-worth" element={<NetWorthCalc />} />
          <Route path="inflation-sync" element={<InflationCalc />} />
          <Route path="roi-sync" element={<ROICalculator />} />
          <Route path="compound-sync" element={<CompoundGrowth />} />
          <Route path="vat-sync" element={<VATCalculator />} />
          <Route path="budget-planner" element={<BudgetPlanner />} />
          <Route path="payback-sync" element={<PaybackPeriod />} />
          <Route path="stock-profit" element={<StockProfit />} />
          <Route path="dividend-yield" element={<DividendYield />} />
          <Route path="coin-predictor" element={<CoinPredictor />} />
          <Route path="mission-timer" element={<MissionTimerTool />} />
          <Route path="signal-scrambler" element={<SignalScrambler />} />
          <Route path="grid-reference" element={<GridReference />} />
          <Route path="bearing-sync" element={<BearingCalc />} />
          <Route path="slope-sync" element={<SlopeCalculator />} />
          <Route path="circle-area" element={<CircleAreaTool />} />
          <Route path="sphere-volume" element={<SphereVolume />} />
          <Route path="triangle-area" element={<TriangleArea />} />
          <Route path="stochastic-probe" element={<Magic8Ball />} />

          {/* Tools 151-200 */}
          <Route path="json-minifier" element={<JSONMinifier />} />
          <Route path="xml-minifier" element={<XMLMinifier />} />
          <Route path="sql-formatter" element={<SQLFormatter />} />
          <Route path="css-formatter" element={<CSSFormatter />} />
          <Route path="js-formatter" element={<JSFormatter />} />
          <Route path="html-formatter" element={<HTMLFormatter />} />
          <Route path="base32-decoder" element={<Base32Decoder />} />
          <Route path="base64-decoder" element={<Base64Decoder />} />
          <Route path="hex-decoder" element={<HexDecoder />} />
          <Route path="binary-decoder" element={<BinaryDecoder />} />
          <Route path="luminous-flux" element={<LuminousFlux />} />
          <Route path="magnetic-field" element={<MagneticField />} />
          <Route path="electric-charge" element={<ElectricCharge />} />
          <Route path="capacitance-sync" element={<CapacitanceSync />} />
          <Route path="inductance-sync" element={<InductanceSync />} />
          <Route path="resistance-sync" element={<ResistanceSync />} />
          <Route path="frequency-sync" element={<FrequencySync />} />
          <Route path="sound-intensity" element={<SoundIntensity />} />
          <Route path="thermal-conduct" element={<ThermalConduct />} />
          <Route path="molar-mass" element={<MolarMass />} />
          <Route path="body-surface" element={<BodySurfaceArea />} />
          <Route path="lean-body" element={<LeanBodyMass />} />
          <Route path="healthy-weight" element={<HealthyWeight />} />
          <Route path="calorie-activities" element={<CalorieActivities />} />
          <Route path="pace-calculator" element={<PaceCalculator />} />
          <Route path="one-rep-max" element={<OneRepMax />} />
          <Route path="wilks-score" element={<WilksScore />} />
          <Route path="protein-needs" element={<ProteinNeeds />} />
          <Route path="water-needs" element={<WaterNeeds />} />
          <Route path="vitamin-d" element={<VitaminDSync />} />
          <Route path="word-wrap" element={<WordWrapTool />} />
          <Route path="text-justify" element={<TextJustify />} />
          <Route path="letter-count" element={<LetterCounter />} />
          <Route path="sentence-count" element={<SentenceCounter />} />
          <Route path="paragraph-count" element={<ParagraphCounter />} />
          <Route path="reading-time" element={<ReadingTime />} />
          <Route path="speaking-time" element={<SpeakingTime />} />
          <Route path="duplicate-probe" element={<DuplicateFinder />} />
          <Route path="signal-diff" element={<TextDiffSimple />} />
          <Route path="text-joiner" element={<TextJoiner />} />
          <Route path="daily-quote" element={<DailyQuote />} />
          <Route path="fact-probe" element={<FactProbe />} />
          <Route path="riddle-probe" element={<RiddleProbe />} />
          <Route path="number-spirit" element={<NumberSpirit />} />
          <Route path="color-spirit" element={<ColorSpirit />} />
          <Route path="entropy-diag" element={<PasswordStrengthAdvanced />} />
          <Route path="secret-case" element={<SecretCaseTool />} />
          <Route path="signal-buffer" element={<SignalBuffer />} />
          <Route path="grid-mapper" element={<GridMapperTool />} />
          <Route path="target-marker" element={<TargetMarkerTool />} />
          <Route path="image-compressor" element={<ImageCompressor />} />
       </Routes>
    </div>
  );
};

export default Tools;
