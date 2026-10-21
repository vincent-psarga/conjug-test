type Props = {
  content: string;
  given: boolean;
  showSolutions: boolean;
};

// A cell is either given to the student, or left for them to fill in.
// The expected answer can be shown on screen, but is never printed.
function Cell({ content, given, showSolutions }: Props) {
  if (given) return content;
  return showSolutions ? (
    <span className="solution screen-only">{content}</span>
  ) : null;
}

export default Cell;
