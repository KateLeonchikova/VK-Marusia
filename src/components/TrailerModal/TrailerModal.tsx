import styles from "./TrailerModal.module.scss";
import ReactModal from "react-modal";
import ReactPlayer from "react-player";
import { Controls } from "./Controls/Controls";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

interface TrailerModalProps {
  isOpen: boolean;
  movieTitle: string;
  trailerUrl: string | null;
  onClose: () => void;
}

export const TrailerModal = ({
  isOpen,
  movieTitle,
  trailerUrl,
  onClose,
}: TrailerModalProps) => {
  const { t } = useTranslation();
  const playerRef = useRef<ReactPlayer>(null);
  const seekingRef = useRef(false);
  const hideControlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showPauseRef = useRef(true);
  const [isPlay, setIsPlay] = useState(true);
  const [played, setPlayed] = useState(0);
  const [showPause, setShowPause] = useState(true);

  const hidePauseIcon = () => {
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    hideControlsTimer.current = setTimeout(() => {
      showPauseRef.current = false;
      setShowPause(false);
    }, 2500);
  };

  useEffect(() => {
    if (isOpen) {
      setIsPlay(true);
      setPlayed(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isPlay) {
      if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
      showPauseRef.current = true;
      setShowPause(true);
      return;
    }

    showPauseRef.current = true;
    setShowPause(true);
    hidePauseIcon();

    return () => {
      if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    };
  }, [isOpen, isPlay]);

  const handlePointerMove = () => {
    if (!isPlay) return;

    if (!showPauseRef.current) {
      showPauseRef.current = true;
      setShowPause(true);
    }

    hidePauseIcon();
  };

  const handlePlayPause = () => {
    setIsPlay((prev) => !prev);
  };

  const handleProgress = (state: { played: number }) => {
    if (!seekingRef.current) setPlayed(state.played);
  };

  const seekFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const fraction = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width)
    );
    setPlayed(fraction);
    playerRef.current?.seekTo(fraction, "fraction");
  };

  const handleSeekStart = (event: React.PointerEvent<HTMLDivElement>) => {
    seekingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    seekFromPointer(event);
  };

  const handleSeekMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!seekingRef.current) return;
    seekFromPointer(event);
  };

  const handleSeekEnd = () => {
    seekingRef.current = false;
  };

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={styles.trailer}
      overlayClassName="overlay"
      shouldCloseOnOverlayClick={true}
      closeTimeoutMS={300}
    >
      {trailerUrl ? (
        <div
          className={styles.trailer__wrapper}
          onPointerMove={handlePointerMove}
        >
          <div
            className={styles.trailer__overlay_layer}
            onClick={handlePlayPause}
          ></div>

          <ReactPlayer
            ref={playerRef}
            url={trailerUrl}
            playing={isPlay}
            controls={false}
            progressInterval={200}
            width="100%"
            height="100%"
            onProgress={handleProgress}
          />

          <div
            className={styles.trailer__progress}
            onPointerDown={handleSeekStart}
            onPointerMove={handleSeekMove}
            onPointerUp={handleSeekEnd}
          >
            <div
              className={styles.trailer__progress_played}
              style={{ width: `${played * 100}%` }}
            />
          </div>

          <Controls
            playing={isPlay}
            showIcon={!isPlay || showPause}
            title={movieTitle}
            handlePlayPause={handlePlayPause}
          />
        </div>
      ) : (
        <div className={styles.trailer__wrapper}>
          <div>{t("movie.videoUnavailable")}</div>
        </div>
      )}

      {!isPlay && (
        <button
          className={styles.trailer__close}
          onClick={onClose}
          aria-label={t("movie.closeTrailer")}
        >
          ×
        </button>
      )}
    </ReactModal>
  );
};
