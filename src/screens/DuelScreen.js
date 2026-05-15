import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, TextInput, Keyboard } from 'react-native';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { Ionicons } from '@expo/vector-icons';

// Fun, predefined penalties for the dice roll
const RANDOM_PENALTIES = [
  "Buy 2 Iced Lattes",
  "Pay for the Dinner",
  "Wash the Dishes",
  "Do 20 Push-ups",
  "Post an Ugly Selfie",
  "Buy the Next Snacks",
  "Clean the Room"
];

export default function DuelScreen() {
  const [gameState, setGameState] = useState('IDLE'); // IDLE, RUNNING, FINISHED
  const [elapsedTime, setElapsedTime] = useState(0);
  const [finalTime, setFinalTime] = useState(0);
  const [resultMessage, setResultMessage] = useState('');
  
  const [targetInputValue, setTargetInputValue] = useState('10'); 
  const [penaltyText, setPenaltyText] = useState(''); // State for the penalty
  
  const targetTime = parseFloat(targetInputValue) || 10.00; 
  const tolerance = 0.30;   

  const startTimeRef = useRef(null);
  const intervalRef = useRef(null);
  const viewShotRef = useRef(); 

  // Function to pick a random penalty
  const rollDiceForPenalty = () => {
    const randomIndex = Math.floor(Math.random() * RANDOM_PENALTIES.length);
    setPenaltyText(RANDOM_PENALTIES[randomIndex]);
  };

  const startGame = () => {
    Keyboard.dismiss(); 
    // Basic validation to ensure a penalty is entered
    if (penaltyText.trim() === '') {
      alert("Please enter a penalty or roll the dice!");
      return;
    }

    setGameState('RUNNING');
    setElapsedTime(0);
    setResultMessage('');
    
    startTimeRef.current = Date.now();
    
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const diffInSeconds = (now - startTimeRef.current) / 1000;
      setElapsedTime(diffInSeconds);
    }, 10);
  };

  const stopGame = () => {
    clearInterval(intervalRef.current);
    const stopTime = elapsedTime;
    setFinalTime(stopTime);
    setGameState('FINISHED');

    calculateResult(stopTime);
  };

  const calculateResult = (stopTime) => {
    const difference = Math.abs(targetTime - stopTime);

    if (difference === 0) {
      setResultMessage("PERFECT MACHINE!");
    } else if (difference <= tolerance) {
      setResultMessage("NICE TRY, BUT YOU PAY!");
    } else {
      if (stopTime < targetTime) {
        setResultMessage("TOO FAST! PANIC SYNDROME.");
      } else {
        setResultMessage("TOO SLOW! GRANDMA REFLEXES.");
      }
    }
  };

  const formatTime = (timeInSeconds) => {
    return timeInSeconds.toFixed(2); 
  };

  const shareReceipt = async () => {
    try {
      const uri = await viewShotRef.current.capture();
      const isAvailable = await Sharing.isAvailableAsync();
      
      if (isAvailable) {
        await Sharing.shareAsync(uri);
      } else {
        alert("Sharing is not available on this platform");
      }
    } catch (error) {
      console.error("Screenshot failed", error);
    }
  };

  const resetGame = () => {
    setGameState('IDLE');
    setElapsedTime(0);
    setPenaltyText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* SETUP PHASE: Hidden when game is finished */}
      {gameState !== 'FINISHED' && (
        <View style={styles.setupContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.headerLabel}>TARGET (SEC):</Text>
            {gameState === 'IDLE' ? (
              <TextInput
                style={styles.timeInput}
                keyboardType="numeric"
                value={targetInputValue}
                onChangeText={setTargetInputValue}
                maxLength={4}
                returnKeyType="done"
              />
            ) : (
              <Text style={styles.activeTargetText}>{targetTime.toFixed(2)}</Text>
            )}
          </View>

          {/* New Penalty Input Section */}
          <View style={styles.inputGroup}>
            <Text style={styles.headerLabel}>PENALTY:</Text>
            {gameState === 'IDLE' ? (
              <View style={styles.penaltyInputRow}>
                <TextInput
                  style={styles.penaltyInput}
                  placeholder="Enter Penalty..."
                  placeholderTextColor="#666"
                  value={penaltyText}
                  onChangeText={setPenaltyText}
                  returnKeyType="done"
                />
                <TouchableOpacity style={styles.diceButton} onPress={rollDiceForPenalty}>
                  <Ionicons name="dice" size={28} color="#FFF" />
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.activePenaltyText}>{penaltyText.toUpperCase()}</Text>
            )}
          </View>
        </View>
      )}

      {/* TIMER SECTION */}
      {gameState !== 'FINISHED' && (
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>{formatTime(elapsedTime)}</Text>
        </View>
      )}

      {/* RECEIPT SECTION (Only shows when finished) */}
      {gameState === 'FINISHED' && (
        <View style={styles.receiptWrapper}>
          <ViewShot ref={viewShotRef} options={{ format: "jpg", quality: 0.9 }}>
            <View style={styles.receiptContainer}>
              <Text style={styles.receiptHeader}>*** CAFE TIME DUEL ***</Text>
              <Text style={styles.receiptDivider}>--------------------------------</Text>
              
              <View style={styles.receiptRow}>
                <Text style={styles.receiptItem}>TARGET TIME:</Text>
                <Text style={styles.receiptItem}>{targetTime.toFixed(2)}s</Text>
              </View>
              
              <View style={styles.receiptRow}>
                <Text style={styles.receiptItem}>YOUR TIME:</Text>
                <Text style={styles.receiptItem}>{finalTime.toFixed(2)}s</Text>
              </View>

              <View style={styles.receiptRow}>
                <Text style={styles.receiptItem}>DIFFERENCE:</Text>
                <Text style={styles.receiptItem}>{Math.abs(targetTime - finalTime).toFixed(3)}s</Text>
              </View>

              <Text style={styles.receiptDivider}>--------------------------------</Text>
              
              {/* PENALTY ROW ON RECEIPT */}
              <View style={styles.receiptPenaltyBox}>
                <Text style={styles.receiptPenaltyLabel}>FEE / PENALTY:</Text>
                <Text style={styles.receiptPenaltyValue}>{penaltyText.toUpperCase()}</Text>
              </View>

              <Text style={styles.receiptTotal}>DIAGNOSIS:</Text>
              <Text style={styles.receiptMessage}>{resultMessage}</Text>
              
              <View style={styles.stampContainer}>
                <Text style={styles.stampText}>BILLED!</Text>
              </View>
            </View>
          </ViewShot>

          <TouchableOpacity style={styles.shareButton} onPress={shareReceipt}>
            <Text style={styles.shareText}>SHARE RECEIPT</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ACTION BUTTONS */}
      {gameState === 'RUNNING' ? (
        <TouchableOpacity style={styles.stopButton} onPress={stopGame}>
          <Text style={styles.buttonText}>STOP!</Text>
        </TouchableOpacity>
      ) : gameState === 'FINISHED' ? (
        <TouchableOpacity style={styles.startButton} onPress={resetGame}>
          <Text style={styles.buttonText}>PLAY AGAIN</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.startButton} onPress={startGame}>
          <Text style={styles.buttonText}>START DUEL</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  setupContainer: {
    width: '90%',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  inputGroup: {
    alignItems: 'center',
    marginBottom: 25,
    width: '100%',
  },
  headerLabel: {
    color: '#A6A6A6',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  timeInput: {
    backgroundColor: '#2C2C30',
    color: '#00C853',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    minWidth: 120,
  },
  activeTargetText: {
    color: '#00C853',
    fontSize: 36,
    fontWeight: 'bold',
  },
  penaltyInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
  },
  penaltyInput: {
    flex: 1,
    backgroundColor: '#2C2C30',
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  diceButton: {
    backgroundColor: '#8E44AD',
    padding: 10,
    borderRadius: 10,
  },
  activePenaltyText: {
    color: '#FF416C',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  timerContainer: {
    marginBottom: 60,
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 80,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  startButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginTop: 10,
  },
  stopButton: {
    backgroundColor: '#C0392B',
    paddingVertical: 40,
    paddingHorizontal: 80,
    borderRadius: 50,
  },
  shareButton: {
    backgroundColor: '#833AB4', 
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 30,
  },
  shareText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  
  // RECEIPT STYLES
  receiptWrapper: {
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  receiptContainer: {
    backgroundColor: '#FDF8E2', 
    padding: 20,
    width: 320,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  receiptHeader: {
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
    marginBottom: 10,
  },
  receiptDivider: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: -1,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  receiptItem: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
  },
  receiptPenaltyBox: {
    backgroundColor: '#EAE1C5',
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
    alignItems: 'center',
  },
  receiptPenaltyLabel: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#555',
    marginBottom: 2,
  },
  receiptPenaltyValue: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: '#D50000',
    fontWeight: '900',
    textAlign: 'center',
  },
  receiptTotal: {
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: '900',
    color: '#000',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 5,
  },
  receiptMessage: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  stampContainer: {
    borderWidth: 3,
    borderColor: '#D50000',
    padding: 10,
    transform: [{ rotate: '-15deg' }],
    alignSelf: 'center',
    marginTop: 5,
  },
  stampText: {
    color: '#D50000',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },
});