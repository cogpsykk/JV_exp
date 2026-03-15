/***************** 
 * Exp_Task *
 *****************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2025.2.3.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'exp_task';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'Пол': '',
    'Возраст': '',
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(InstrRoutineBegin());
flowScheduler.add(InstrRoutineEachFrame());
flowScheduler.add(InstrRoutineEnd());
const trainloopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trainloopLoopBegin(trainloopLoopScheduler));
flowScheduler.add(trainloopLoopScheduler);
flowScheduler.add(trainloopLoopEnd);



const taskloopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(taskloopLoopBegin(taskloopLoopScheduler));
flowScheduler.add(taskloopLoopScheduler);
flowScheduler.add(taskloopLoopEnd);



flowScheduler.add(endRoutineBegin());
flowScheduler.add(endRoutineEachFrame());
flowScheduler.add(endRoutineEnd());
flowScheduler.add(exitRoutRoutineBegin());
flowScheduler.add(exitRoutRoutineEachFrame());
flowScheduler.add(exitRoutRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'train_stimuli.xlsx', 'path': 'train_stimuli.xlsx'},
    {'name': 'trainimage/lake.png', 'path': 'trainimage/lake.png'},
    {'name': 'trainimage/ball.png', 'path': 'trainimage/ball.png'},
    {'name': 'trainimage/car.png', 'path': 'trainimage/car.png'},
    {'name': 'task_stimuli.xlsx', 'path': 'task_stimuli.xlsx'},
    {'name': 'taskimage/student.png', 'path': 'taskimage/student.png'},
    {'name': 'taskimage/sport.png', 'path': 'taskimage/sport.png'},
    {'name': 'taskimage/farm.png', 'path': 'taskimage/farm.png'},
    {'name': 'taskimage/room.png', 'path': 'taskimage/room.png'},
    {'name': 'taskimage/price.png', 'path': 'taskimage/price.png'},
    {'name': 'taskimage/elf.png', 'path': 'taskimage/elf.png'},
    {'name': 'taskimage/mary.png', 'path': 'taskimage/mary.png'},
    {'name': 'taskimage/usa.png', 'path': 'taskimage/usa.png'},
    {'name': 'taskimage/bird.png', 'path': 'taskimage/bird.png'},
    {'name': 'taskimage/pink.png', 'path': 'taskimage/pink.png'},
    {'name': 'taskimage/wind.png', 'path': 'taskimage/wind.png'},
    {'name': 'taskimage/fire.png', 'path': 'taskimage/fire.png'},
    {'name': 'taskimage/man.png', 'path': 'taskimage/man.png'},
    {'name': 'taskimage/egg.png', 'path': 'taskimage/egg.png'},
    {'name': 'taskimage/sheep.png', 'path': 'taskimage/sheep.png'},
    {'name': 'taskimage/picknic.png', 'path': 'taskimage/picknic.png'},
    {'name': 'taskimage/bergen.png', 'path': 'taskimage/bergen.png'},
    {'name': 'taskimage/garage.png', 'path': 'taskimage/garage.png'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.2.3';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var InstrClock;
var inst;
var key_inst;
var TrainingClock;
var train_prime;
var key_train;
var image;
var train_answClock;
var key_train_answ;
var traintext;
var taskClock;
var prime;
var key_resp;
var image_2;
var taskanswClock;
var answtask;
var texttask;
var endClock;
var text_2;
var key_end;
var exitRoutClock;
var text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "Instr"
  InstrClock = new util.Clock();
  inst = new visual.TextStim({
    win: psychoJS.window,
    name: 'inst',
    text: 'Вам будут последовательно представлены короткие задачи.\nПеред каждой задачей на экране появится одно слово, а затем текст самой задачи.\nПрочитайте задачу и нажмите Enter — после этого появится поле для ответа. Время на решение задачи у вас не ограничено. Но после того как вы нажмёте Enter, вернуться к задаче будет нельзя — это нормально и является частью процедуры.\nВведите ваш ответ с клавиатуры:\nесли ответ число — введите его цифрами;\nесли ответ слово или словосочетание — введите его буквами.\nПосле ввода нажмите Enter, чтобы перейти к следующему заданию.\nПожалуйста, отвечайте внимательно и самостоятельно. \nНекоторые задания могут показаться лёгкими, другие — сложными. Нам важно, чтобы вы отвечали честно и так, как вам кажется правильным.\nЭксперимент занимает около 10–15 минут.\nВаши ответы полностью анонимны и будут использованы только в обобщённом виде.\nКогда будете готовы начать, нажмите ПРОБЕЛ.\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_inst = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Training"
  TrainingClock = new util.Clock();
  train_prime = new visual.TextStim({
    win: psychoJS.window,
    name: 'train_prime',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_train = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.9, 0.7],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  // Initialize components for Routine "train_answ"
  train_answClock = new util.Clock();
  key_train_answ = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  traintext = new visual.TextBox({
    win: psychoJS.window,
    name: 'traintext',
    text: '',
    placeholder: 'undefined',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  // Initialize components for Routine "task"
  taskClock = new util.Clock();
  prime = new visual.TextStim({
    win: psychoJS.window,
    name: 'prime',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  image_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.9, 0.7],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  // Initialize components for Routine "taskansw"
  taskanswClock = new util.Clock();
  answtask = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  texttask = new visual.TextBox({
    win: psychoJS.window,
    name: 'texttask',
    text: '',
    placeholder: 'undefined',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  // Initialize components for Routine "end"
  endClock = new util.Clock();
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_end = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "exitRout"
  exitRoutClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: 'Подождите, идет сохранение данных...',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var InstrMaxDurationReached;
var _key_inst_allKeys;
var InstrMaxDuration;
var InstrComponents;
function InstrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    InstrClock.reset();
    routineTimer.reset();
    InstrMaxDurationReached = false;
    // update component parameters for each repeat
    key_inst.keys = undefined;
    key_inst.rt = undefined;
    _key_inst_allKeys = [];
    psychoJS.experiment.addData('Instr.started', globalClock.getTime());
    InstrMaxDuration = null
    // keep track of which components have finished
    InstrComponents = [];
    InstrComponents.push(inst);
    InstrComponents.push(key_inst);
    
    for (const thisComponent of InstrComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function InstrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instr' ---
    // get current time
    t = InstrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *inst* updates
    if (t >= 0.0 && inst.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      inst.tStart = t;  // (not accounting for frame time here)
      inst.frameNStart = frameN;  // exact frame index
      
      inst.setAutoDraw(true);
    }
    
    
    // if inst is active this frame...
    if (inst.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_inst* updates
    if (t >= 0.0 && key_inst.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_inst.tStart = t;  // (not accounting for frame time here)
      key_inst.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_inst.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_inst.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_inst.clearEvents(); });
    }
    
    // if key_inst is active this frame...
    if (key_inst.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_inst.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_inst_allKeys = _key_inst_allKeys.concat(theseKeys);
      if (_key_inst_allKeys.length > 0) {
        key_inst.keys = _key_inst_allKeys[_key_inst_allKeys.length - 1].name;  // just the last key pressed
        key_inst.rt = _key_inst_allKeys[_key_inst_allKeys.length - 1].rt;
        key_inst.duration = _key_inst_allKeys[_key_inst_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of InstrComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function InstrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instr' ---
    for (const thisComponent of InstrComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Instr.stopped', globalClock.getTime());
    key_inst.stop();
    // the Routine "Instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trainloop;
function trainloopLoopBegin(trainloopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trainloop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'train_stimuli.xlsx',
      seed: undefined, name: 'trainloop'
    });
    psychoJS.experiment.addLoop(trainloop); // add the loop to the experiment
    currentLoop = trainloop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrainloop of trainloop) {
      snapshot = trainloop.getSnapshot();
      trainloopLoopScheduler.add(importConditions(snapshot));
      trainloopLoopScheduler.add(TrainingRoutineBegin(snapshot));
      trainloopLoopScheduler.add(TrainingRoutineEachFrame());
      trainloopLoopScheduler.add(TrainingRoutineEnd(snapshot));
      trainloopLoopScheduler.add(train_answRoutineBegin(snapshot));
      trainloopLoopScheduler.add(train_answRoutineEachFrame());
      trainloopLoopScheduler.add(train_answRoutineEnd(snapshot));
      trainloopLoopScheduler.add(trainloopLoopEndIteration(trainloopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trainloopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trainloop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trainloopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var taskloop;
function taskloopLoopBegin(taskloopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    taskloop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'task_stimuli.xlsx',
      seed: undefined, name: 'taskloop'
    });
    psychoJS.experiment.addLoop(taskloop); // add the loop to the experiment
    currentLoop = taskloop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTaskloop of taskloop) {
      snapshot = taskloop.getSnapshot();
      taskloopLoopScheduler.add(importConditions(snapshot));
      taskloopLoopScheduler.add(taskRoutineBegin(snapshot));
      taskloopLoopScheduler.add(taskRoutineEachFrame());
      taskloopLoopScheduler.add(taskRoutineEnd(snapshot));
      taskloopLoopScheduler.add(taskanswRoutineBegin(snapshot));
      taskloopLoopScheduler.add(taskanswRoutineEachFrame());
      taskloopLoopScheduler.add(taskanswRoutineEnd(snapshot));
      taskloopLoopScheduler.add(taskloopLoopEndIteration(taskloopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function taskloopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(taskloop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function taskloopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var TrainingMaxDurationReached;
var _key_train_allKeys;
var TrainingMaxDuration;
var TrainingComponents;
function TrainingRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Training' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    TrainingClock.reset();
    routineTimer.reset();
    TrainingMaxDurationReached = false;
    // update component parameters for each repeat
    train_prime.setText(primeword);
    key_train.keys = undefined;
    key_train.rt = undefined;
    _key_train_allKeys = [];
    image.setImage(st_image);
    psychoJS.experiment.addData('Training.started', globalClock.getTime());
    TrainingMaxDuration = null
    // keep track of which components have finished
    TrainingComponents = [];
    TrainingComponents.push(train_prime);
    TrainingComponents.push(key_train);
    TrainingComponents.push(image);
    
    for (const thisComponent of TrainingComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function TrainingRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Training' ---
    // get current time
    t = TrainingClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *train_prime* updates
    if (t >= 0.0 && train_prime.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      train_prime.tStart = t;  // (not accounting for frame time here)
      train_prime.frameNStart = frameN;  // exact frame index
      
      train_prime.setAutoDraw(true);
    }
    
    
    // if train_prime is active this frame...
    if (train_prime.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (train_prime.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      train_prime.tStop = t;  // not accounting for scr refresh
      train_prime.frameNStop = frameN;  // exact frame index
      // update status
      train_prime.status = PsychoJS.Status.FINISHED;
      train_prime.setAutoDraw(false);
    }
    
    
    // *key_train* updates
    if (t >= 1.1 && key_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_train.tStart = t;  // (not accounting for frame time here)
      key_train.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_train.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_train.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_train.clearEvents(); });
    }
    
    // if key_train is active this frame...
    if (key_train.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_train.getKeys({
        keyList: typeof ['enter','return'] === 'string' ? [['enter','return']] : ['enter','return'], 
        waitRelease: false
      });
      _key_train_allKeys = _key_train_allKeys.concat(theseKeys);
      if (_key_train_allKeys.length > 0) {
        key_train.keys = _key_train_allKeys[_key_train_allKeys.length - 1].name;  // just the last key pressed
        key_train.rt = _key_train_allKeys[_key_train_allKeys.length - 1].rt;
        key_train.duration = _key_train_allKeys[_key_train_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *image* updates
    if (t >= 1 && image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image.tStart = t;  // (not accounting for frame time here)
      image.frameNStart = frameN;  // exact frame index
      
      image.setAutoDraw(true);
    }
    
    
    // if image is active this frame...
    if (image.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of TrainingComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function TrainingRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Training' ---
    for (const thisComponent of TrainingComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Training.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_train.corr, level);
    }
    psychoJS.experiment.addData('key_train.keys', key_train.keys);
    if (typeof key_train.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_train.rt', key_train.rt);
        psychoJS.experiment.addData('key_train.duration', key_train.duration);
        routineTimer.reset();
        }
    
    key_train.stop();
    // the Routine "Training" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var train_answMaxDurationReached;
var _key_train_answ_allKeys;
var train_answMaxDuration;
var train_answComponents;
function train_answRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_answ' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_answClock.reset();
    routineTimer.reset();
    train_answMaxDurationReached = false;
    // update component parameters for each repeat
    key_train_answ.keys = undefined;
    key_train_answ.rt = undefined;
    _key_train_answ_allKeys = [];
    traintext.setText('');
    traintext.refresh();
    traintext.setText('');
    traintext.setPlaceholder('Ввод ответа');
    psychoJS.experiment.addData('train_answ.started', globalClock.getTime());
    train_answMaxDuration = null
    // keep track of which components have finished
    train_answComponents = [];
    train_answComponents.push(key_train_answ);
    train_answComponents.push(traintext);
    
    for (const thisComponent of train_answComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function train_answRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_answ' ---
    // get current time
    t = train_answClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_train_answ* updates
    if (t >= 0.0 && key_train_answ.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_train_answ.tStart = t;  // (not accounting for frame time here)
      key_train_answ.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_train_answ.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_train_answ.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_train_answ.clearEvents(); });
    }
    
    // if key_train_answ is active this frame...
    if (key_train_answ.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_train_answ.getKeys({
        keyList: typeof ['enter','return'] === 'string' ? [['enter','return']] : ['enter','return'], 
        waitRelease: false
      });
      _key_train_answ_allKeys = _key_train_answ_allKeys.concat(theseKeys);
      if (_key_train_answ_allKeys.length > 0) {
        key_train_answ.keys = _key_train_answ_allKeys[_key_train_answ_allKeys.length - 1].name;  // just the last key pressed
        key_train_answ.rt = _key_train_answ_allKeys[_key_train_answ_allKeys.length - 1].rt;
        key_train_answ.duration = _key_train_answ_allKeys[_key_train_answ_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *traintext* updates
    if (t >= 0.0 && traintext.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      traintext.tStart = t;  // (not accounting for frame time here)
      traintext.frameNStart = frameN;  // exact frame index
      
      traintext.setAutoDraw(true);
    }
    
    
    // if traintext is active this frame...
    if (traintext.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of train_answComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function train_answRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'train_answ' ---
    for (const thisComponent of train_answComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('train_answ.stopped', globalClock.getTime());
    key_train_answ.stop();
    psychoJS.experiment.addData('traintext.text',traintext.text)
    // the Routine "train_answ" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var taskMaxDurationReached;
var _key_resp_allKeys;
var taskMaxDuration;
var taskComponents;
function taskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'task' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    taskClock.reset();
    routineTimer.reset();
    taskMaxDurationReached = false;
    // update component parameters for each repeat
    prime.setText(primeword);
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    image_2.setImage(st_image);
    psychoJS.experiment.addData('task.started', globalClock.getTime());
    taskMaxDuration = null
    // keep track of which components have finished
    taskComponents = [];
    taskComponents.push(prime);
    taskComponents.push(key_resp);
    taskComponents.push(image_2);
    
    for (const thisComponent of taskComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function taskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'task' ---
    // get current time
    t = taskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *prime* updates
    if (t >= 0.0 && prime.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prime.tStart = t;  // (not accounting for frame time here)
      prime.frameNStart = frameN;  // exact frame index
      
      prime.setAutoDraw(true);
    }
    
    
    // if prime is active this frame...
    if (prime.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (prime.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      prime.tStop = t;  // not accounting for scr refresh
      prime.frameNStop = frameN;  // exact frame index
      // update status
      prime.status = PsychoJS.Status.FINISHED;
      prime.setAutoDraw(false);
    }
    
    
    // *key_resp* updates
    if (t >= 1.1 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof ['enter','return'] === 'string' ? [['enter','return']] : ['enter','return'], 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *image_2* updates
    if (t >= 1 && image_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image_2.tStart = t;  // (not accounting for frame time here)
      image_2.frameNStart = frameN;  // exact frame index
      
      image_2.setAutoDraw(true);
    }
    
    
    // if image_2 is active this frame...
    if (image_2.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of taskComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function taskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'task' ---
    for (const thisComponent of taskComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('task.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "task" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var taskanswMaxDurationReached;
var _answtask_allKeys;
var taskanswMaxDuration;
var taskanswComponents;
function taskanswRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'taskansw' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    taskanswClock.reset();
    routineTimer.reset();
    taskanswMaxDurationReached = false;
    // update component parameters for each repeat
    answtask.keys = undefined;
    answtask.rt = undefined;
    _answtask_allKeys = [];
    texttask.setText('');
    texttask.refresh();
    texttask.setText('');
    texttask.setPlaceholder('Ввод ответа');
    psychoJS.experiment.addData('taskansw.started', globalClock.getTime());
    taskanswMaxDuration = null
    // keep track of which components have finished
    taskanswComponents = [];
    taskanswComponents.push(answtask);
    taskanswComponents.push(texttask);
    
    for (const thisComponent of taskanswComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function taskanswRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'taskansw' ---
    // get current time
    t = taskanswClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *answtask* updates
    if (t >= 0.0 && answtask.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      answtask.tStart = t;  // (not accounting for frame time here)
      answtask.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { answtask.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { answtask.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { answtask.clearEvents(); });
    }
    
    // if answtask is active this frame...
    if (answtask.status === PsychoJS.Status.STARTED) {
      let theseKeys = answtask.getKeys({
        keyList: typeof ['enter','return'] === 'string' ? [['enter','return']] : ['enter','return'], 
        waitRelease: false
      });
      _answtask_allKeys = _answtask_allKeys.concat(theseKeys);
      if (_answtask_allKeys.length > 0) {
        answtask.keys = _answtask_allKeys[_answtask_allKeys.length - 1].name;  // just the last key pressed
        answtask.rt = _answtask_allKeys[_answtask_allKeys.length - 1].rt;
        answtask.duration = _answtask_allKeys[_answtask_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *texttask* updates
    if (t >= 0.0 && texttask.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      texttask.tStart = t;  // (not accounting for frame time here)
      texttask.frameNStart = frameN;  // exact frame index
      
      texttask.setAutoDraw(true);
    }
    
    
    // if texttask is active this frame...
    if (texttask.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of taskanswComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function taskanswRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'taskansw' ---
    for (const thisComponent of taskanswComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('taskansw.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(answtask.corr, level);
    }
    psychoJS.experiment.addData('answtask.keys', answtask.keys);
    if (typeof answtask.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('answtask.rt', answtask.rt);
        psychoJS.experiment.addData('answtask.duration', answtask.duration);
        routineTimer.reset();
        }
    
    answtask.stop();
    psychoJS.experiment.addData('texttask.text',texttask.text)
    // the Routine "taskansw" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var endMaxDurationReached;
var _key_end_allKeys;
var endMaxDuration;
var endComponents;
function endRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'end' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    endClock.reset();
    routineTimer.reset();
    endMaxDurationReached = false;
    // update component parameters for each repeat
    text_2.setText('Спасибо вам большое за прохождение этого эксперимента, для завершения нажмите Enter или Return');
    key_end.keys = undefined;
    key_end.rt = undefined;
    _key_end_allKeys = [];
    psychoJS.experiment.addData('end.started', globalClock.getTime());
    endMaxDuration = null
    // keep track of which components have finished
    endComponents = [];
    endComponents.push(text_2);
    endComponents.push(key_end);
    
    for (const thisComponent of endComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function endRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'end' ---
    // get current time
    t = endClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_2* updates
    if (t >= 0.0 && text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_2.tStart = t;  // (not accounting for frame time here)
      text_2.frameNStart = frameN;  // exact frame index
      
      text_2.setAutoDraw(true);
    }
    
    
    // if text_2 is active this frame...
    if (text_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_end* updates
    if (t >= 0.0 && key_end.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_end.tStart = t;  // (not accounting for frame time here)
      key_end.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_end.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_end.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_end.clearEvents(); });
    }
    
    // if key_end is active this frame...
    if (key_end.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_end.getKeys({
        keyList: typeof ['enter','return'] === 'string' ? [['enter','return']] : ['enter','return'], 
        waitRelease: false
      });
      _key_end_allKeys = _key_end_allKeys.concat(theseKeys);
      if (_key_end_allKeys.length > 0) {
        key_end.keys = _key_end_allKeys[_key_end_allKeys.length - 1].name;  // just the last key pressed
        key_end.rt = _key_end_allKeys[_key_end_allKeys.length - 1].rt;
        key_end.duration = _key_end_allKeys[_key_end_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of endComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function endRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'end' ---
    for (const thisComponent of endComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('end.stopped', globalClock.getTime());
    key_end.stop();
    // the Routine "end" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var exitRoutMaxDurationReached;
var exitRoutMaxDuration;
var exitRoutComponents;
function exitRoutRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'exitRout' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    exitRoutClock.reset();
    routineTimer.reset();
    exitRoutMaxDurationReached = false;
    // update component parameters for each repeat
    // Disable downloading results to browser
    psychoJS._saveResults = 0;
    
    // Generate filename for results
    let filename = psychoJS._experiment._experimentName + '_' + psychoJS._experiment._datetime + '.csv';
    
    // Extract data object from experiment
    let dataObj = psychoJS._experiment._trialsData;
    
    // Convert data object to CSV
    let data = [Object.keys(dataObj[0])].concat(dataObj).map(it => {
    return Object.values(it).toString()
    }).join('\n')
    
    // Send data to OSF via DataPipe
    console.log('Saving data...');
    fetch('https://pipe.jspsych.org/api/data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: '*/*',
        },
        body: JSON.stringify({
        experimentID: 'aPZWlBJHSBIv', // *experiment ID*
        filename: filename, 
        data: data,
        }),
    }).then(response => response.json()).then(data => {
    // Log response aud force experiment end
    console.log(data);
    quitPsychoJS();
    })
    psychoJS.experiment.addData('exitRout.started', globalClock.getTime());
    exitRoutMaxDuration = null
    // keep track of which components have finished
    exitRoutComponents = [];
    exitRoutComponents.push(text);
    
    for (const thisComponent of exitRoutComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function exitRoutRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'exitRout' ---
    // get current time
    t = exitRoutClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // if text is active this frame...
    if (text.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of exitRoutComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function exitRoutRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'exitRout' ---
    for (const thisComponent of exitRoutComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('exitRout.stopped', globalClock.getTime());
    // the Routine "exitRout" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
