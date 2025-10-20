"use client";

import React, { useEffect, useRef, useState } from "react";

export default function Game() {
  //Settings
  const movementSpeed = 5;
  const gameSpeed = 5;
  const playerSize = 10;
  const mapSize = 700;
  const targetSize = 50;

  //Logic
  const playing = useRef(false);
  const maximumX = 700;
  const maximumY = 700;
  const [targetX, setTargetX] = useState(0);
  const [targetY, setTargetY] = useState(0);
  const targetXRef = useRef(0);
  const targetYRef = useRef(0);
  const [targetVisible, setTargetVisible] = useState(false);
  const [currentX, setCurrentX] = useState(mapSize / 2);
  const [currentY, setCurrentY] = useState(mapSize / 2);
  const xRef = useRef(mapSize / 2);
  const yRef = useRef(mapSize / 2);
  const moveUp = useRef(0);
  const moveDown = useRef(0);
  const moveRight = useRef(0);
  const moveLeft = useRef(0);

  function wait(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function random(maximum: number) {
    const min = targetSize / 2;
    const max = maximum - targetSize / 2;
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  const spawnTarget = () => {
      const x = random(maximumX);
      const y = random(maximumY);
      setTargetX(x);
      setTargetY(y);
      targetXRef.current = x;
      targetYRef.current = y;
      setTargetVisible(true);
    };

  function checkHit(targetY: number, targetX: number) {
    const topBound = targetY - targetSize / 2;
    const bottomBound = targetY + targetSize / 2;
    const rightBound = targetX + targetSize / 2;
    const leftBound = targetX - targetSize / 2;

    const playerTop = yRef.current - playerSize / 2;
    const playerBottom = yRef.current + playerSize / 2;
    const playerLeft = xRef.current - playerSize / 2;
    const playerRight = xRef.current + playerSize / 2;

    if (
      playerRight >= leftBound &&
      playerLeft <= rightBound &&
      playerBottom >= topBound &&
      playerTop <= bottomBound
    ) {
      spawnTarget();
    }
  }

  function hit() {}

  const gameStart = async () => {
    spawnTarget();
    playing.current = true;
    while (playing.current) {
      checkHit(targetYRef.current, targetXRef.current);
      if (moveUp.current == 1) {
        yRef.current = Math.max(yRef.current - movementSpeed, playerSize / 2);
        setCurrentY(yRef.current);
      }
      if (moveDown.current == 1) {
        yRef.current = Math.min(
          yRef.current + movementSpeed,
          maximumY - playerSize / 2
        );
        setCurrentY(yRef.current);
      }
      if (moveRight.current == 1) {
        xRef.current = Math.min(
          xRef.current + movementSpeed,
          maximumX - playerSize / 2
        );
        setCurrentX(xRef.current);
      }
      if (moveLeft.current == 1) {
        xRef.current = Math.max(xRef.current - movementSpeed, playerSize / 2);
        setCurrentX(xRef.current);
      }
      await wait(gameSpeed);
    }
  };

  const SpawnTarget = () => {};

  useEffect(() => {
    gameStart();

    const keyDownHandler = (key: KeyboardEvent) => {
      if (key.key === "w" || key.key === "W") {
        moveUp.current = 1;
      } else if (key.key === "s" || key.key === "S") {
        moveDown.current = 1;
      } else if (key.key === "d" || key.key === "D") {
        moveRight.current = 1;
      } else if (key.key === "a" || key.key === "A") {
        moveLeft.current = 1;
      }
    };

    const keyUpHandler = (key: KeyboardEvent) => {
      if (key.key === "w" || key.key === "W") {
        moveUp.current = 0;
      } else if (key.key === "s" || key.key === "S") {
        moveDown.current = 0;
      } else if (key.key === "d" || key.key === "D") {
        moveRight.current = 0;
      } else if (key.key === "a" || key.key === "A") {
        moveLeft.current = 0;
      }
    };

    window.addEventListener("keydown", keyDownHandler);
    window.addEventListener("keyup", keyUpHandler);

    return () => {
      window.removeEventListener("keydown", keyDownHandler);
      window.removeEventListener("keyup", keyUpHandler);
    };
  }, []);

  return (
    <div className="flex justify-center items-center w-full h-full bg-black">
      <div
        className="grid grid-cols-8 bg-white relative"
        style={{ width: mapSize, height: mapSize }}
      >
        <div
          className="bg-red-500 absolute"
          style={{
            width: playerSize,
            height: playerSize,
            left: currentX,
            top: currentY,
            transform: "translate(-50%,-50%)",
          }}
        />
        <div
          className="bg-blue-500 absolute"
          style={{
            width: targetSize,
            height: targetSize,
            left: targetX,
            top: targetY,
            transform: "translate(-50%,-50%)",
            visibility: targetVisible ? "visible" : "hidden",
          }}
        />
      </div>
    </div>
  );
}
