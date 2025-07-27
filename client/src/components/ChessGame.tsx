import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Chess piece types
type PieceType = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';
type PieceColor = 'white' | 'black';

interface ChessPiece {
  type: PieceType;
  color: PieceColor;
}

type ChessBoard = (ChessPiece | null)[][];

// Chess piece Unicode symbols
const pieceSymbols: Record<PieceColor, Record<PieceType, string>> = {
  white: {
    king: '♔',
    queen: '♕',
    rook: '♖',
    bishop: '♗',
    knight: '♘',
    pawn: '♙'
  },
  black: {
    king: '♚',
    queen: '♛',
    rook: '♜',
    bishop: '♝',
    knight: '♞',
    pawn: '♟'
  }
};

// Initial chess board setup
const initialBoard: ChessBoard = [
  [
    { type: 'rook', color: 'black' },
    { type: 'knight', color: 'black' },
    { type: 'bishop', color: 'black' },
    { type: 'queen', color: 'black' },
    { type: 'king', color: 'black' },
    { type: 'bishop', color: 'black' },
    { type: 'knight', color: 'black' },
    { type: 'rook', color: 'black' }
  ],
  Array(8).fill({ type: 'pawn', color: 'black' }),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill({ type: 'pawn', color: 'white' }),
  [
    { type: 'rook', color: 'white' },
    { type: 'knight', color: 'white' },
    { type: 'bishop', color: 'white' },
    { type: 'queen', color: 'white' },
    { type: 'king', color: 'white' },
    { type: 'bishop', color: 'white' },
    { type: 'knight', color: 'white' },
    { type: 'rook', color: 'white' }
  ]
];

interface Position {
  row: number;
  col: number;
}

const ChessGame: React.FC = () => {
  const [board, setBoard] = useState<ChessBoard>(initialBoard);
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [currentPlayer, setCurrentPlayer] = useState<PieceColor>('white');
  const [gameStatus, setGameStatus] = useState<'playing' | 'check' | 'checkmate' | 'draw'>('playing');
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [capturedPieces, setCapturedPieces] = useState<{ white: ChessPiece[], black: ChessPiece[] }>({
    white: [],
    black: []
  });

  // Check if a move is valid (basic validation)
  const isValidMove = (from: Position, to: Position, piece: ChessPiece): boolean => {
    const { row: fromRow, col: fromCol } = from;
    const { row: toRow, col: toCol } = to;
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);
    
    // Can't capture own piece
    const targetPiece = board[toRow][toCol];
    if (targetPiece && targetPiece.color === piece.color) {
      return false;
    }

    switch (piece.type) {
      case 'pawn':
        const direction = piece.color === 'white' ? -1 : 1;
        const startRow = piece.color === 'white' ? 6 : 1;
        
        // Moving forward
        if (fromCol === toCol) {
          if (toRow === fromRow + direction && !targetPiece) {
            return true;
          }
          // First move can be 2 squares
          if (fromRow === startRow && toRow === fromRow + 2 * direction && !targetPiece) {
            return true;
          }
        }
        // Capturing diagonally
        else if (colDiff === 1 && toRow === fromRow + direction && targetPiece) {
          return true;
        }
        return false;

      case 'rook':
        return (rowDiff === 0 || colDiff === 0) && isPathClear(from, to);

      case 'bishop':
        return rowDiff === colDiff && isPathClear(from, to);

      case 'queen':
        return (rowDiff === 0 || colDiff === 0 || rowDiff === colDiff) && isPathClear(from, to);

      case 'knight':
        return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);

      case 'king':
        return rowDiff <= 1 && colDiff <= 1;

      default:
        return false;
    }
  };

  // Check if path is clear for pieces that move in lines
  const isPathClear = (from: Position, to: Position): boolean => {
    const { row: fromRow, col: fromCol } = from;
    const { row: toRow, col: toCol } = to;
    
    const rowStep = toRow > fromRow ? 1 : toRow < fromRow ? -1 : 0;
    const colStep = toCol > fromCol ? 1 : toCol < fromCol ? -1 : 0;
    
    let currentRow = fromRow + rowStep;
    let currentCol = fromCol + colStep;
    
    while (currentRow !== toRow || currentCol !== toCol) {
      if (board[currentRow][currentCol] !== null) {
        return false;
      }
      currentRow += rowStep;
      currentCol += colStep;
    }
    
    return true;
  };

  // Handle square click
  const handleSquareClick = (row: number, col: number) => {
    const clickedPiece = board[row][col];
    
    if (selectedSquare) {
      const { row: fromRow, col: fromCol } = selectedSquare;
      const piece = board[fromRow][fromCol];
      
      if (piece && isValidMove(selectedSquare, { row, col }, piece)) {
        // Make the move
        const newBoard = board.map(row => [...row]);
        const capturedPiece = newBoard[row][col];
        
        newBoard[row][col] = piece;
        newBoard[fromRow][fromCol] = null;
        
        // Update captured pieces
        if (capturedPiece) {
          setCapturedPieces(prev => ({
            ...prev,
            [capturedPiece.color]: [...prev[capturedPiece.color], capturedPiece]
          }));
        }
        
        setBoard(newBoard);
        
        // Add move to history
        const moveNotation = `${piece.type} ${String.fromCharCode(97 + fromCol)}${8 - fromRow} to ${String.fromCharCode(97 + col)}${8 - row}`;
        setMoveHistory(prev => [...prev, moveNotation]);
        
        // Switch players
        setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white');
      }
      
      setSelectedSquare(null);
    } else if (clickedPiece && clickedPiece.color === currentPlayer) {
      setSelectedSquare({ row, col });
    }
  };

  // Reset game
  const resetGame = () => {
    setBoard(initialBoard);
    setSelectedSquare(null);
    setCurrentPlayer('white');
    setGameStatus('playing');
    setMoveHistory([]);
    setCapturedPieces({ white: [], black: [] });
  };

  return (
    <div className="h-full max-w-7xl mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Chess Board */}
        <div className="lg:col-span-2">
          <Card className="bg-gradient-to-br from-amber-900/40 to-orange-900/40 border-2 border-amber-400/70 shadow-2xl shadow-amber-500/30 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-amber-200 text-2xl font-bold drop-shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">♛</span>
                  Cowguana Chess Challenge
                </div>
                <Badge className={`${currentPlayer === 'white' ? 'bg-white text-black' : 'bg-black text-white'} text-lg px-4 py-2`}>
                  {currentPlayer === 'white' ? 'White' : 'Black'} to move
                </Badge>
              </CardTitle>
            </CardHeader>
            
            <CardContent className="p-6">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 p-4 rounded-xl shadow-2xl border-4 border-amber-600">
                <div className="grid grid-cols-8 gap-0 w-full max-w-2xl mx-auto aspect-square">
                  {board.map((row, rowIndex) =>
                    row.map((piece, colIndex) => {
                      const isLightSquare = (rowIndex + colIndex) % 2 === 0;
                      const isSelected = selectedSquare?.row === rowIndex && selectedSquare?.col === colIndex;
                      
                      return (
                        <div
                          key={`${rowIndex}-${colIndex}`}
                          className={`
                            aspect-square flex items-center justify-center cursor-pointer text-4xl md:text-5xl font-bold transition-all duration-200 hover:scale-105 border border-amber-800/20
                            ${isLightSquare ? 'bg-amber-200' : 'bg-amber-800'}
                            ${isSelected ? 'ring-4 ring-blue-500 ring-opacity-70 bg-blue-300' : ''}
                            hover:bg-opacity-80
                          `}
                          onClick={() => handleSquareClick(rowIndex, colIndex)}
                        >
                          {piece && (
                            <span 
                              className={`drop-shadow-lg ${piece.color === 'white' ? 'text-white filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : 'text-black'}`}
                            >
                              {pieceSymbols[piece.color][piece.type]}
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
              
              <div className="flex justify-center mt-6">
                <Button 
                  onClick={resetGame}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
                >
                  New Game
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Game Info */}
        <div className="space-y-6">
          {/* Game Status */}
          <Card className="bg-gradient-to-br from-amber-900/40 to-orange-900/40 border-2 border-amber-400/70 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-amber-200 text-lg font-bold">Game Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-amber-100 space-y-2">
                <div>Status: <span className="text-green-300 font-semibold capitalize">{gameStatus}</span></div>
                <div>Current Turn: <span className="text-blue-300 font-semibold capitalize">{currentPlayer}</span></div>
                <div>Moves: <span className="text-purple-300 font-semibold">{moveHistory.length}</span></div>
              </div>
            </CardContent>
          </Card>

          {/* Captured Pieces */}
          <Card className="bg-gradient-to-br from-amber-900/40 to-orange-900/40 border-2 border-amber-400/70 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-amber-200 text-lg font-bold">Captured Pieces</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-white font-semibold mb-2">White Captured:</div>
                  <div className="flex flex-wrap gap-1">
                    {capturedPieces.white.map((piece, index) => (
                      <span key={index} className="text-2xl">
                        {pieceSymbols[piece.color][piece.type]}
                      </span>
                    ))}
                    {capturedPieces.white.length === 0 && <span className="text-gray-400">None</span>}
                  </div>
                </div>
                
                <div>
                  <div className="text-black font-semibold mb-2">Black Captured:</div>
                  <div className="flex flex-wrap gap-1">
                    {capturedPieces.black.map((piece, index) => (
                      <span key={index} className="text-2xl">
                        {pieceSymbols[piece.color][piece.type]}
                      </span>
                    ))}
                    {capturedPieces.black.length === 0 && <span className="text-gray-400">None</span>}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Move History */}
          <Card className="bg-gradient-to-br from-amber-900/40 to-orange-900/40 border-2 border-amber-400/70 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-amber-200 text-lg font-bold">Move History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-64 overflow-y-auto space-y-1">
                {moveHistory.length === 0 ? (
                  <div className="text-gray-400">No moves yet</div>
                ) : (
                  moveHistory.map((move, index) => (
                    <div key={index} className="text-amber-100 text-sm">
                      {index + 1}. {move}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ChessGame;