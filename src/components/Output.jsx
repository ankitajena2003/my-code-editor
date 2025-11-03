import { useState } from "react";
import {
  Box,
  Button,
  Text,
  useToast,
  Textarea,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { executeCode } from "../api";

const Output = ({ editorRef, language }) => {
  const toast = useToast();
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [userInput, setUserInput] = useState("");

  const runCode = async () => {
    const sourceCode = editorRef.current.getValue();

    if (!sourceCode.trim()) {
      toast({
        title: "No code to run",
        description: "Please write some code before running.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);
    setIsError(false);
    setOutput("");

    try {
      const result = await executeCode(language, sourceCode, userInput);

      if (result.stderr) {
        setIsError(true);
        setOutput(result.stderr);
      } else {
        // ✅ Combine stdout & output cleanly
        const fullOutput =
          result.output && result.output.trim().length > 0
            ? result.output
            : "✅ Code executed successfully!";
        setOutput(fullOutput);
      }
    } catch (err) {
      console.error(err);
      setIsError(true);
      setOutput("❌ Error: Unable to run code.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box w="50%">
      <Text mb={2} fontSize="lg" fontWeight="bold" color="green.300">
        🖥 Output Console
      </Text>

      {/* 🧮 User Input Area */}
      <VStack align="start" spacing={3} mb={4}>
        <Text fontSize="md" color="gray.300">
          🧑‍💻 Program Input (optional)
        </Text>
        <Textarea
          placeholder="Type input for your code here..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          bg="#1a1a2e"
          borderColor="#333"
          color="white"
          _placeholder={{ color: "gray.500" }}
          _hover={{ borderColor: "#00ffcc" }}
          _focus={{
            borderColor: "#00ffcc",
            boxShadow: "0 0 10px #00ffcc",
          }}
          rows={3}
        />
      </VStack>

      {/* 🚀 Run Button */}
      <HStack w="full" justify="center" mb={4}>
        <Button
          colorScheme="green"
          w="60%"
          isLoading={isLoading}
          onClick={runCode}
          _hover={{
            transform: "scale(1.05)",
            boxShadow: "0 0 20px #00ffcc",
          }}
          _active={{ transform: "scale(0.98)" }}
          transition="0.2s"
        >
          🚀 Run Code
        </Button>
      </HStack>

      {/* 🧾 Output Box */}
      <Box
        height="60vh"
        p={3}
        bg="#0d0d19"
        color={isError ? "red.300" : "green.200"}
        border="1px solid"
        borderRadius={8}
        borderColor={isError ? "red.500" : "#333"}
        fontFamily="monospace"
        overflowY="auto"
        whiteSpace="pre-wrap"
        boxShadow="0 0 15px rgba(0,255,204,0.15)"
      >
        {output
          ? output
          : '💡 Write some code, add input (optional), and click "Run Code" to see results here.'}
      </Box>
    </Box>
  );
};

export default Output;
