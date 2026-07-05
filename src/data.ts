import { SupportCard, VideoCard } from './types';

export const SUPPORT_CARDS: SupportCard[] = [
  {
    id: 'user-manual',
    iconType: 'blue-circular',
    title: 'User Manual',
    description: 'Read or download the complete user manual (PDF) for operational and troubleshooting guidelines.',
    pdfUrl: 'https://www.haier.com/images/support/manual/AC_User_Manual_2026.pdf',
  },
  {
    id: 'e-waste',
    iconType: 'green-circular',
    title: 'E-Waste Guidelines',
    description: 'Environment-friendly disposal guidelines. Learn how to recycle your old Haier appliances responsibly.',
    pdfUrl: 'https://www.haier.com/images/support/ewaste/E-Waste_Disposal_Guide.pdf',
  },
  {
    id: 'installation-video',
    iconType: 'purple-circular',
    title: 'Installation & Usage Video',
    description: 'Step-by-step video instructions for wall mounting, plumbing, and first-time configuration.',
    pdfUrl: 'https://www.haier.com/images/support/videos/AC_Installation_Flow.pdf',
  },
  {
    id: 'warranty-info',
    iconType: 'orange-shield',
    title: 'Warranty Information',
    description: 'Know your product warranty details, terms of service, and compressor coverage timelines.',
    pdfUrl: 'https://www.haier.com/images/support/warranty/AC_Warranty_Card.pdf',
  },
  {
    id: 'customer-care',
    iconType: 'blue-headphone',
    title: 'Customer Care',
    description: 'Connect directly with our 24/7 helpline, support email, or raise a local home service request.',
    phoneNumbers: ['1800-102-9999', '1800-419-9999'],
    email: 'customercare@haier.com',
    timings: '24/7 Toll-Free Support',
  }
];

export const VIDEO_CARDS: VideoCard[] = [
  {
    id: 'power-btn',
    title: 'Power On/Off',
    subtitle: 'Learn how to turn your Haier AC ON and OFF correctly.',
    thumbnail: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=600&auto=format&fit=crop',
    videoDuration: '1:40',
    explanation: 'The Power button is the primary controller for starting and stopping the air conditioning unit. Proper start and stop procedures protect the compressor and microchips from power surges.',
    instructions: [
      'Aim the remote control directly at the display panel of the indoor AC unit.',
      'Press the red Power button to initiate cooling or standby.',
      'A confirmation beep from the AC unit indicates that the signal was received.',
      'To switch off, press the Power button again.'
    ],
    tips: [
      'Always wait at least 3 minutes before restarting the AC after switching it off.',
      'Keep the remote sensor window clean and free from obstructions for seamless signaling.'
    ],
    notes: [
      'The remote control displays the current state. If the remote shows icons but the AC is inactive, verify your room main switch power supply.'
    ],
    faqs: [
      {
        question: 'Why does the AC not turn on immediately when I press Power?',
        answer: 'The system has a built-in 3-minute compressor safety delay to equalize internal coolant pressure before starting up.'
      },
      {
        question: 'Does the AC consume power when turned off via the remote?',
        answer: 'Yes, a tiny amount of standby power is consumed. For complete shutdown, switch off the main electrical board plug.'
      }
    ],
    relatedButtons: ['turbo-quiet', 'cool-mode', 'reset-btn']
  },
  {
    id: 'turbo-quiet',
    title: 'Turbo / Quiet Mode Explained',
    subtitle: 'Understand Turbo cooling and Quiet operation for maximum comfort.',
    thumbnail: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=600&auto=format&fit=crop',
    videoDuration: '4:15',
    explanation: 'The Turbo/Quiet function allows you to choose between maximum airflow capacity for ultra-fast cooling, or minimal fan speeds for a completely silent, peaceful indoor environment.',
    instructions: [
      'Turn on the AC and set it to Cool Mode.',
      'Press the Turbo/Quiet button once to activate Turbo cooling. You will see a fan speed rise or Turbo indicator.',
      'Press the Turbo/Quiet button again to switch to Quiet mode. The indoor unit fan speed drops to super low.',
      'Press the button a third time to exit and resume your standard fan settings.'
    ],
    tips: [
      'Run Turbo mode for 15-20 minutes when you first enter a hot room, then switch to ECO or normal Cool mode to save power.',
      'Quiet mode is highly recommended while sleeping or during office hours to prevent noise distractions.'
    ],
    notes: [
      'In Turbo mode, the indoor fan will run at its absolute maximum capacity, which is slightly noisier but ensures rapid heat exchange.'
    ],
    faqs: [
      {
        question: 'How long can I run Turbo mode safely?',
        answer: 'You can run it as long as you want, but the system normally steps down automatically after 30 minutes to safeguard the motor.'
      },
      {
        question: 'Does Quiet mode reduce cooling performance?',
        answer: 'It reduces the rate of air circulation, meaning it will take longer to cool down a hot room, but is perfect for maintaining temperature.'
      }
    ],
    relatedButtons: ['cool-mode', 'fan-speed', 'sleep-mode']
  },
  {
    id: 'cool-mode',
    title: 'What is Cool Mode?',
    subtitle: 'Learn how Cool Mode maintains your desired room temperature.',
    thumbnail: 'https://images.unsplash.com/photo-1621905252507-b354bc25edac?q=80&w=600&auto=format&fit=crop',
    videoDuration: '2:55',
    explanation: 'Cool Mode is the primary refrigerating mode of your Haier AC. In this mode, the compressor operates according to the temperature set on your remote control to establish stable, continuous room cooling.',
    instructions: [
      'Press the Mode button repeatedly until the snowflake icon appears on the remote screen.',
      'Use the Temp Up and Down keys to choose your desired temperature (24°C is highly recommended).',
      'The AC will blow cold air until your room matches this temperature, then modulate the compressor speed.'
    ],
    tips: [
      'Every degree you increase on your thermostat (e.g., setting to 24°C instead of 18°C) saves roughly 6% in electricity costs.',
      'Ensure windows and doors are sealed tightly to prevent warm air drafts.'
    ],
    notes: [
      'The default temperature range is between 16°C and 30°C on all modern Haier remote controllers.'
    ],
    faqs: [
      {
        question: 'Why is the fan blowing but no cold air is coming out?',
        answer: 'Check if the AC is in Cool Mode rather than Fan Mode. If in Cool Mode, the compressor may take 3 minutes to activate.'
      },
      {
        question: 'What is the most energy-efficient cooling temperature?',
        answer: 'Bureau of Energy Efficiency (BEE) recommends 24°C as the optimal temperature for human comfort and energy savings.'
      }
    ],
    relatedButtons: ['eco-mode', 'temp-up', 'temp-down']
  },
  {
    id: 'self-clean',
    title: 'Self Clean Function',
    subtitle: 'Discover how Self Clean removes moisture and keeps the indoor unit clean.',
    thumbnail: 'https://images.unsplash.com/photo-1563161402-8411cf22c400?q=80&w=600&auto=format&fit=crop',
    videoDuration: '5:12',
    explanation: "Haier's Self-Clean technology freezes the evaporator coil with moisture from the air, trapping accumulated dust and mold. It then melts the frost instantly and flushes it out through the drainage pipe, drying the coils afterward to prevent bacterial growth.",
    instructions: [
      'Press the Self Clean button on the remote control.',
      'The AC will instantly stop normal operation and show \"CL\" on the indoor display panel.',
      'The entire process takes approximately 21 to 30 minutes to complete.',
      'The unit will beep and return to standby or normal mode automatically when finished.'
    ],
    tips: [
      'Activate the Self Clean feature once every 14 days to preserve clean indoor air quality and eliminate damp odors.',
      'Keep the room well-ventilated after the process is complete.'
    ],
    notes: [
      'During this process, you may hear slight crackling sounds. This is completely normal and is caused by thermal contraction of plastic components during freezing.'
    ],
    faqs: [
      {
        question: 'Should the AC be on or off when starting Self Clean?',
        answer: 'You can initiate it while the AC is running or when it is in standby mode.'
      },
      {
        question: 'Does this replace professional AC servicing?',
        answer: 'It maintains the internal coils and prevents mold, but manual filter cleanings and yearly professional tune-ups are still recommended.'
      }
    ],
    relatedButtons: ['health-mode', 'dry-mode', 'power-btn']
  },
  {
    id: 'eco-mode',
    title: 'What is Eco Mode?',
    subtitle: 'Reduce electricity consumption while maintaining comfortable cooling.',
    thumbnail: 'https://images.unsplash.com/photo-1591181520189-abbe073ffaa1?q=80&w=600&auto=format&fit=crop',
    videoDuration: '3:02',
    explanation: 'Eco Mode regulates the maximum frequency of your inverter compressor to reduce energy consumption. It caps power usage at three distinct levels, keeping your utility bills low while maintaining a comfortable thermal standard.',
    instructions: [
      'Ensure the AC is turned on and set to Cool Mode.',
      'Press the ECO button on the remote controller.',
      'An \"ECO\" icon or message will illuminate on the remote display.',
      'The AC compressor will dynamically optimize operations for minimal electricity drain.'
    ],
    tips: [
      'Eco Mode is ideal to run during night hours when the ambient outdoor temperatures have dropped.',
      'Combine Eco Mode with Sleep Mode for the absolute lowest power consumption.'
    ],
    notes: [
      'If the ambient outdoor temperature is extremely high, Eco Mode might restrict maximum cooling speed. Turn it off for rapid initial cooling.'
    ],
    faqs: [
      {
        question: 'How much energy does Eco Mode save?',
        answer: 'It can reduce overall energy consumption by up to 20% to 60% depending on the mode setting and outdoor climate.'
      },
      {
        question: 'Can I change the temperature in Eco Mode?',
        answer: 'Yes, you can still adjust your target temperature, but the system limits compressor spikes.'
      }
    ],
    relatedButtons: ['cool-mode', 'sleep-mode', 'temp-up']
  },
  {
    id: 'temp-up',
    title: 'Increase Temperature',
    subtitle: 'Learn when and why to increase the AC temperature.',
    thumbnail: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop',
    videoDuration: '1:48',
    explanation: 'The Temperature Up button raises the desired room temperature in precise steps. Raising the temperature lightens the compressor load, directly saving electricity and preventing shivering.',
    instructions: [
      'Aim your remote control directly at the AC receiver.',
      'Press the \"+\" or \"▲\" button to raise the temperature by 1°C.',
      'The new target temperature will blink briefly on the indoor unit panel.'
    ],
    tips: [
      'Raise the temperature to 26°C or 27°C if you are sitting with a light blanket or feel chilly.',
      'Raise the temperature gradually in the evening to let your body adjust to natural outdoor cooling.'
    ],
    notes: [
      'On Haier AC remotes, the maximum target temperature you can program is 30°C.'
    ],
    faqs: [
      {
        question: 'Does raising temperature save electricity immediately?',
        answer: 'Yes, because the compressor works less to close the temperature gap, thereby using less electrical wattage.'
      },
      {
        question: 'Can I raise the temperature in Fan Only mode?',
        answer: 'No, temperature selection is disabled in Fan Only mode as the compressor remains inactive.'
      }
    ],
    relatedButtons: ['temp-down', 'cool-mode', 'sleep-mode']
  },
  {
    id: 'temp-down',
    title: 'Decrease Temperature',
    subtitle: 'Set the perfect cooling temperature for maximum comfort.',
    thumbnail: 'https://images.unsplash.com/photo-1595930600002-2d8c2e1f85cc?q=80&w=600&auto=format&fit=crop',
    videoDuration: '1:52',
    explanation: 'The Temperature Down button lowers your set point, triggering the compressor to increase speed and pump more refrigerant to cool the room down to your set limit.',
    instructions: [
      'Point the remote at the indoor AC receiver.',
      'Press the \"-\" or \"▼\" button to reduce the target temperature by 1°C.',
      'The indoor AC display will immediately reflect the new setting.'
    ],
    tips: [
      'Avoid dropping the target temperature below 22°C unless necessary. This prevents heavy power spikes and compressor stress.',
      'Use Turbo Mode instead of setting a very low temperature if you want instant cooling relief.'
    ],
    notes: [
      'The lowest temperature threshold supported by Haier AC units is 16°C.'
    ],
    faqs: [
      {
        question: 'Does lowering the temp to 16°C cool the room faster than 24°C?',
        answer: 'No. The rate of cooling is identical. Setting it to 16°C only instructs the compressor to run much longer without stopping.'
      },
      {
        question: 'Is it bad for the AC to run at 16°C constantly?',
        answer: 'Yes, running it at maximum power constantly can lead to coil freezing, water leakage, and shortened hardware lifespan.'
      }
    ],
    relatedButtons: ['temp-up', 'cool-mode', 'turbo-quiet']
  },
  {
    id: 'fan-speed',
    title: 'Fan Speed Control',
    subtitle: 'Learn Auto, Low, Medium and High fan speed settings.',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
    videoDuration: '3:10',
    explanation: 'The Fan Speed button adjusts the intensity of the air thrown by the indoor blower unit. Adjusting fan speed allows you to customize the rate of air circulation and reach corners of large rooms.',
    instructions: [
      'Press the FAN button on the remote control.',
      'Observe the fan speed bars rising or shifting on the remote screen.',
      'Cycle through Low, Medium, High, or Auto fan modes to select your ideal draft intensity.'
    ],
    tips: [
      'Choose \"Auto\" fan speed. The smart system will blow fast initially to cool the room, then drop to low speed once the set temp is achieved.',
      'Use High fan speed to push air across long, rectangular rooms.'
    ],
    notes: [
      'In Dry Mode, the fan speed is auto-regulated at a preset low level and cannot be changed manually.'
    ],
    faqs: [
      {
        question: 'Does higher fan speed consume significantly more power?',
        answer: 'No. Blower fans use very little power (typically 30-60W), which is negligible compared to the compressor.'
      },
      {
        question: 'What is Auto Fan Speed?',
        answer: 'It is a smart mode that adjusts the fan speed dynamically based on the difference between the set and actual room temperature.'
      }
    ],
    relatedButtons: ['turbo-quiet', 'vertical-swing', 'horizontal-swing']
  },
  {
    id: 'vertical-swing',
    title: 'Vertical Swing',
    subtitle: 'Control up and down airflow for even cooling.',
    thumbnail: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=600&auto=format&fit=crop&sig=vs',
    videoDuration: '2:08',
    explanation: 'The Vertical Swing button activates the horizontal louvers, sweeping airflow up and down to prevent localized draft freeze and ensure cold air is distributed evenly across the room height.',
    instructions: [
      'Press the SWING U/D (Up/Down) button once to activate continuous vertical movement.',
      'Watch the louver move up and down.',
      'Press the button again when the louver reaches your preferred stationary angle to lock its position.'
    ],
    tips: [
      'When cooling, direct the louvers upward. Cool air is heavier and sinks naturally, creating an even, pleasant room climate.',
      'Avoid directing the cold breeze straight onto your face or body to prevent cold drafts.'
    ],
    notes: [
      'Never force the louvers manually with your hands. Doing so can break the delicate gears of the internal stepper motor.'
    ],
    faqs: [
      {
        question: 'Why does the vertical louver close completely sometimes?',
        answer: 'The louver shuts automatically when the AC is turned off, runs Self-Clean, or during low-temperature coil protection.'
      },
      {
        question: 'Can I lock the louver at any custom angle?',
        answer: 'Yes, pressing the button when the louver reaches your desired angle locks it in that exact spot.'
      }
    ],
    relatedButtons: ['horizontal-swing', 'fan-speed']
  },
  {
    id: 'horizontal-swing',
    title: 'Horizontal Swing',
    subtitle: 'Adjust left and right airflow direction easily.',
    thumbnail: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600&auto=format&fit=crop&sig=hs',
    videoDuration: '2:12',
    explanation: 'The Horizontal Swing button controls the internal vertical deflectors, pushing the cooled air left and right to avoid obstructions and deliver cooling to remote corners of the room.',
    instructions: [
      'Press the SWING L/R (Left/Right) button on your remote control.',
      'The vertical blades inside the grill will start oscillating left and right.',
      'Press the button again to freeze the blades at your target left, right, or center angle.'
    ],
    tips: [
      'Combine horizontal and vertical swings to activate "3D Airflow" which eliminates hotspots in large spaces.',
      'If you have a bed or desk on one side of the room, lock the horizontal swing in that direction.'
    ],
    notes: [
      'On some basic Haier AC models, the horizontal swing deflectors are adjusted manually by shifting tabs on the blades.'
    ],
    faqs: [
      {
        question: 'What is 3D Airflow?',
        answer: 'It is the simultaneous operation of both horizontal and vertical swings, providing a gentle draft-free multi-dimensional air coverage.'
      },
      {
        question: 'Why do the inner blades stay still when I press Swing?',
        answer: 'Verify if your model features motor-driven horizontal swing; basic models require physical adjustments.'
      }
    ],
    relatedButtons: ['vertical-swing', 'fan-speed']
  },
  {
    id: 'dry-mode',
    title: 'Dry Mode Explained',
    subtitle: 'Remove humidity efficiently during rainy weather.',
    thumbnail: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?q=80&w=600&auto=format&fit=crop&sig=dm',
    videoDuration: '2:40',
    explanation: 'Dry Mode acts as a dehumidifier. The AC drops the fan speed to low and runs the compressor on dynamic cycles to capture airborne moisture on the cold evaporator coils, draining it away to make muggy air comfortable.',
    instructions: [
      'Press the MODE button until the water droplet icon appears on your screen.',
      'Set the temperature to the current room temperature or slightly lower.',
      'The AC will run in dehumidification mode, circulating clean, dry air.'
    ],
    tips: [
      'Dry Mode is highly recommended for rainy seasons or humid monsoon weeks when room dampness is high.',
      'Do not set the temperature too low in Dry Mode as the system naturally prioritizes moisture removal over rapid refrigeration.'
    ],
    notes: [
      'In Dry Mode, the fan speed is controlled by the system and cannot be modified manually.'
    ],
    faqs: [
      {
        question: 'Does Dry Mode save electricity?',
        answer: 'Yes, because the fan runs slowly and the compressor cycles on and off at lower speeds, drawing less total current.'
      },
      {
        question: 'How is Dry Mode different from Cool Mode?',
        answer: 'Cool Mode focuses on lowering the room temperature rapidly, whereas Dry Mode focuses purely on extracting excess water vapor.'
      }
    ],
    relatedButtons: ['cool-mode', 'health-mode']
  },
  {
    id: 'sleep-mode',
    title: 'Sleep Mode',
    subtitle: 'Enjoy silent operation and comfortable night cooling.',
    thumbnail: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=600&auto=format&fit=crop&sig=sm',
    videoDuration: '3:18',
    explanation: "Sleep Mode adjusts the AC operation to match your body's natural drop in temperature while sleeping. It automatically raises the set temperature by 1°C per hour for the first two hours (up to 2°C total), saving energy and ensuring you don't wake up shivering.",
    instructions: [
      'Turn on the AC in Cool Mode and set your preferred temperature.',
      'Press the SLEEP button on the remote.',
      'The sleep icon (moon and stars) will appear on the remote screen.',
      'The display screen on the indoor AC will dim or switch off.'
    ],
    tips: [
      'Always activate Sleep Mode when going to bed to prevent throat dryness and avoid high midnight electricity bills.',
      'Combine Sleep Mode with Eco Mode for ultimate green operation.'
    ],
    notes: [
      'The Sleep Mode program will automatically terminate or turn off the AC after 8 hours of continuous operation.'
    ],
    faqs: [
      {
        question: 'Does Sleep Mode completely switch off the AC?',
        answer: 'No, it keeps the AC running but stabilizes the temperature 2°C higher than your initial set point before shutting off after 8 hours.'
      },
      {
        question: 'Can I use Sleep Mode in Fan Only mode?',
        answer: 'No, Sleep Mode requires active cooling (Cool or Dry) to carry out temperature scaling.'
      }
    ],
    relatedButtons: ['eco-mode', 'light-control', 'timer-mode']
  },
  {
    id: 'extra-function',
    title: 'Extra Function Button',
    subtitle: 'Explore additional smart features available on your Haier AC.',
    thumbnail: 'https://images.unsplash.com/photo-1563161402-8411cf22c400?q=80&w=600&auto=format&fit=crop&sig=ef',
    videoDuration: '3:05',
    explanation: 'The Extra Function button acts as an advanced portal key. It allows you to scroll through and activate hidden system features like Health Airflow, F-A-H ventilation, 10°C Heating, or dynamic sensor displays.',
    instructions: [
      'Press the EXTRA FUNCTION button repeatedly to cycle through various icons on your remote display.',
      'Wait for the specific icon you want to start flashing.',
      'Press the Confirm/Cancel button within 10 seconds to lock the feature in.'
    ],
    tips: [
      'Refer to your specific model catalog to see which Extra Functions are physically enabled on your AC unit.',
      'If you accidentally enter Extra Function, press any other primary button to exit immediately.'
    ],
    notes: [
      'If you do not press Confirm within 10 seconds of selection, the flashing icon will disappear and cancel.'
    ],
    faqs: [
      {
        question: 'What does the flashing arrow represent under Extra Function?',
        answer: 'It represents Health Airflow mode, which directs the air louver straight up or down to avoid direct blowing.'
      },
      {
        question: 'Why do some options beep but do not activate?',
        answer: 'Some premium functions displayed on the universal remote control might not be supported by your specific AC hardware model.'
      }
    ],
    relatedButtons: ['confirm-cancel', 'health-mode', 'timer-mode']
  },
  {
    id: 'health-mode',
    title: 'Health Mode',
    subtitle: 'Learn how the Health function improves indoor air quality.',
    thumbnail: 'https://images.unsplash.com/photo-1591181520189-abbe073ffaa1?q=80&w=600&auto=format&fit=crop&sig=hm',
    videoDuration: '2:35',
    explanation: 'The Health Mode activates the integrated electronic ionizer or UV sterilization modules built inside premium Haier AC units. This process releases negative ions that bond with micro-dust, allergens, and bacteria, rendering them harmless.',
    instructions: [
      'Turn on the AC unit.',
      'Press the HEALTH button on the remote control (or select it via Extra Function).',
      'The small green or black Pine Tree icon will appear on the remote display, indicating active air purification.'
    ],
    tips: [
      'Turn on Health Mode if you have pets, toddlers, or family members sensitive to airborne dust or seasonal pollens.',
      'Keep your indoor filters clean for Health Mode to operate at peak filtration efficiency.'
    ],
    notes: [
      'Health Mode operates in tandem with Cool, Dry, or Fan modes without affecting your temperature settings.'
    ],
    faqs: [
      {
        question: 'Does Health Mode produce ozone?',
        answer: 'No. Haier ionizers operate within strict safe guidelines and produce no harmful ozone compounds.'
      },
      {
        question: 'Does this mean I do not need to wash my filters?',
        answer: 'No. The physical dust filters must still be washed manually every 15 days to prevent airflow blockage.'
      }
    ],
    relatedButtons: ['self-clean', 'extra-function']
  },
  {
    id: 'timer-mode',
    title: 'Timer Function',
    subtitle: 'Automatically turn your AC ON or OFF at scheduled times.',
    thumbnail: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop&sig=tm',
    videoDuration: '4:05',
    explanation: 'The Timer feature allows you to program automatic turn-on (Timer ON) and automatic turn-off (Timer OFF) schedules. This is perfect for pre-cooling your home or turning off the AC in the early morning.',
    instructions: [
      'Press the TIMER button on your remote control to toggle between ON and OFF timer settings.',
      'Use the Temp Up and Down keys to set the desired hours or clock time.',
      'Press the Confirm/Cancel button to register and start the timer countdown.'
    ],
    tips: [
      'Set a Timer OFF for 4:00 AM when sleeping. By that hour, the atmosphere has cooled down, and you can sleep comfortably without running the compressor.',
      'Program the Timer ON 30 minutes before you return home from work for an instantly cool room.'
    ],
    notes: [
      'The timer increments in 0.5-hour steps up to 12 hours, and 1-hour steps up to 24 hours.'
    ],
    faqs: [
      {
        question: 'How do I cancel an active timer?',
        answer: 'Press the Timer button to go to the active timer screen, then press the Confirm/Cancel button once to clear it.'
      },
      {
        question: 'Does the timer work if the remote is placed in another room?',
        answer: 'No, the remote control itself sends the signal at the set hour, so it must remain within signal range of the AC unit.'
      }
    ],
    relatedButtons: ['confirm-cancel', 'sleep-mode']
  },
  {
    id: 'confirm-cancel',
    title: 'Confirm & Cancel',
    subtitle: 'Save or cancel Timer and Function settings easily.',
    thumbnail: 'https://images.unsplash.com/photo-1595930600002-2d8c2e1f85cc?q=80&w=600&auto=format&fit=crop&sig=cc',
    videoDuration: '1:45',
    explanation: 'The Confirm/Cancel button acts as the enter/escape key for advanced remote programs. It saves newly selected configurations or deletes active schedules with a single press.',
    instructions: [
      'After setting a timer or selecting an extra function, watch for the flashing indicator.',
      'Press the CONFIRM/CANCEL button to save the settings. The icon will stop flashing.',
      'To remove a function, select it again so it flashes, and press CONFIRM/CANCEL to clear it.'
    ],
    tips: [
      'A successful confirmation is usually greeted with a double-beep tone from the indoor AC unit.',
      'Always aim the remote at the AC when pressing this key.'
    ],
    notes: [
      'This button will not trigger any action if no advanced functions are actively flashing on the display.'
    ],
    faqs: [
      {
        question: 'Why did my timer setting disappear without saving?',
        answer: 'You must press Confirm/Cancel within 10 seconds of selecting the time, otherwise the remote exits setup mode automatically.'
      },
      {
        question: 'Does this button reset the remote?',
        answer: 'No. To reset the remote, you must use the physical recessed Reset button.'
      }
    ],
    relatedButtons: ['timer-mode', 'extra-function']
  },
  {
    id: 'child-lock',
    title: 'Child Lock',
    subtitle: 'Prevent accidental button presses using the Lock function.',
    thumbnail: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=600&auto=format&fit=crop&sig=cl',
    videoDuration: '1:30',
    explanation: 'The Child Lock function locks the remote keypad. This prevents children, pets, or accidental bumps from changing your current cooling modes or target temperatures.',
    instructions: [
      'Aim the remote at the AC unit.',
      'Press the \"+\" and \"-\" (Temp Up & Down) buttons together for 3 seconds.',
      'A Padlock icon will appear on the remote LCD screen.',
      'To unlock, press the same two buttons together again for 3 seconds.'
    ],
    tips: [
      'If your remote screen is ON but none of the buttons are responding, look for the small Padlock icon on the screen—it means Child Lock is active.',
      'Store your remote on the wall holder to prevent kids from playing with it.'
    ],
    notes: [
      'On older Haier remotes, there is a small recessed hole labeled \"LOCK\" that requires a paperclip to press.'
    ],
    faqs: [
      {
        question: 'Does Child Lock turn off the AC?',
        answer: 'No, it only locks the remote keys. The AC will continue to run in its current state.'
      },
      {
        question: 'Can I still turn off the AC from the indoor power button if locked?',
        answer: 'Yes, the physical button on the indoor unit always functions for emergency shutdowns.'
      }
    ],
    relatedButtons: ['reset-btn', 'power-btn']
  },
  {
    id: 'light-control',
    title: 'Display Light Control',
    subtitle: 'Turn the indoor display light ON or OFF anytime.',
    thumbnail: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600&auto=format&fit=crop&sig=lc',
    videoDuration: '1:25',
    explanation: 'The Light button toggles the illuminated temperature and WiFi indicator screen on the front panel of your indoor unit. This allows you to have a completely dark room for sleeping.',
    instructions: [
      'Point the remote directly at the AC unit.',
      'Press the LIGHT button once to extinguish the front panel display.',
      'Press the LIGHT button again to re-illuminate the temperature indicators.'
    ],
    tips: [
      'Turn off the display light at night to improve sleep quality. The AC will still cool the room normally.',
      'If you suspect the AC is not receiving remote commands, turn the light ON to observe beep signals.'
    ],
    notes: [
      'Even when the display light is turned OFF, the AC will still beep and blink once when a new command is received, then go dark again.'
    ],
    faqs: [
      {
        question: 'Why does my AC display light keep blinking?',
        answer: 'A flashing light typically indicates the AC is in WiFi pairing mode or there is a system fault (error code).'
      },
      {
        question: 'Does turning off the light save electricity?',
        answer: 'Only a negligible amount, as the display LED panel consumes less than 1 watt of power.'
      }
    ],
    relatedButtons: ['sleep-mode', 'power-btn']
  },
  {
    id: 'reset-btn',
    title: 'Remote Reset',
    subtitle: 'Learn how to reset the remote if it stops responding.',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop&sig=rb',
    videoDuration: '1:55',
    explanation: 'The Reset function wipes the remote control’s transient RAM, clearing any active timer schedules, clock offsets, or locked keys, and restores the factory-default 24°C Cool Mode.',
    instructions: [
      'Locate the small recessed hole labeled \"RESET\" on the front panel of your remote.',
      'Insert a paperclip, toothpick, or safety pin into the hole.',
      'Gently press and hold for 2 seconds.',
      'The entire LCD screen will light up for a second and then reset.'
    ],
    tips: [
      'Always reset the remote if you see scrambled or missing text characters on the screen, or if it freezes.',
      'Replace the remote batteries if the reset does not bring back the screen characters.'
    ],
    notes: [
      'Resetting the remote control will not erase or affect any error logs stored inside the actual AC unit.'
    ],
    faqs: [
      {
        question: 'When should I reset my remote?',
        answer: 'Reset when the remote becomes unresponsive, locks up, or displays weird characters.'
      },
      {
        question: 'Do I need to reset the remote after changing batteries?',
        answer: 'Usually no, but doing so helps synchronize the remote state with the AC.'
      }
    ],
    relatedButtons: ['child-lock', 'power-btn']
  }
];

export const WIFI_STEPS = [
  {
    step: 1,
    title: 'Download HaiSmart App',
    description: 'Get the official HaiSmart App from Google Play Store or Apple App Store and register an account.',
  },
  {
    step: 2,
    title: 'Activate AC WiFi Mode',
    description: 'Aim remote at AC. Press the "COOL" and "WIND" buttons together (or press "TURBO" 6 times on older remotes) until you hear a beep and the WiFi indicator on the AC display begins flashing rapidly.',
  },
  {
    step: 3,
    title: 'Add Device in App',
    description: 'Open the app, sign in, tap the "+" icon on the dashboard, and select "Air Conditioner". Choose your specific model or auto-discover.',
  },
  {
    step: 4,
    title: 'Connect to AC Hotspot',
    description: 'Connect your smartphone to the broadcasted AC WiFi network (typically starts with "HAIER-XXXX"). Return to the app.',
  },
  {
    step: 5,
    title: 'Input Home WiFi Password',
    description: 'Select your home 2.4GHz WiFi network, type its password, and confirm. Let the progress circle reach 100% and label your room!',
  }
];
