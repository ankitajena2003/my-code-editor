import { Box, Heading, Text } from "@chakra-ui/react";
import CodeEditor from "./components/CodeEditor";

function App() {
  return (
    <Box
      minH="100vh"
      position="relative"
      overflow="hidden"
      bgGradient="radial-gradient(circle at top left, #1a1033, #0a0515)"
      color="gray.200"
      px={6}
      py={8}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
    >
      {/* Animated Background Lights */}
      <Box
        position="absolute"
        top="-50%"
        left="-50%"
        w="200%"
        h="200%"
        bg="radial-gradient(circle at 20% 20%, rgba(128,90,213,0.2), transparent 40%), radial-gradient(circle at 80% 80%, rgba(56,178,172,0.2), transparent 40%)"
        animation="moveBackground 10s ease-in-out infinite alternate"
        zIndex={0}
      />

      {/* Title */}
      <Box textAlign="center" mb={8} zIndex={1}>
        <Heading
          as="h1"
          size="2xl"
          bgGradient="linear(to-r, #7f5af0, #2cb67d)"
          bgClip="text"
          fontWeight="extrabold"
          letterSpacing="wider"
          textShadow="0 0 25px #805ad5"
          animation="glowTitle 3s ease-in-out infinite alternate"
        >
          ⚡ Code Editor App
        </Heading>
        <Text fontSize="lg" color="gray.400" mt={2}>
          Write, run, and test your code instantly with style ✨
        </Text>
      </Box>

      {/* Editor Box */}
      <Box
        w={["100%", "90%", "80%"]}
        p={8}
        borderRadius="2xl"
        position="relative"
        overflow="hidden"
        zIndex={1}
        bg="rgba(15, 10, 25, 0.85)"
        boxShadow="0 0 40px rgba(128,90,213,0.4)"
        backdropFilter="blur(10px)"
        border="2px solid transparent"
        backgroundClip="padding-box, border-box"
        backgroundImage="linear-gradient(#0f0a19, #0f0a19), linear-gradient(90deg, #7f5af0, #2cb67d, #7f5af0)"
        backgroundOrigin="border-box"
        animation="borderGlow 5s linear infinite"
      >
        <CodeEditor />
      </Box>

      {/* Keyframes */}
      <style>
        {`
          @keyframes glowTitle {
            from { text-shadow: 0 0 10px #7f5af0, 0 0 30px #2cb67d; }
            to { text-shadow: 0 0 30px #2cb67d, 0 0 60px #7f5af0; }
          }

          @keyframes borderGlow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
          }

          @keyframes moveBackground {
            0% { transform: translate(0, 0); }
            100% { transform: translate(50px, 50px); }
          }
        `}
      </style>
    </Box>
  );
}

export default App;
